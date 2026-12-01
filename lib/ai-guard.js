import { getCloudflareContext } from "@opennextjs/cloudflare";

// Sonnet 4.6 list price: $3 per million input tokens, $15 per million output.
const INPUT_MICROS_PER_TOKEN = 3;
const OUTPUT_MICROS_PER_TOKEN = 15;

// Worst-case cost of one call, in millionths of a dollar. Assumes about
// 3 characters per token, which overestimates for English text.
export function estimateMicros(promptChars, maxOutputTokens) {
  return Math.ceil(promptChars / 3) * INPUT_MICROS_PER_TOKEN + maxOutputTokens * OUTPUT_MICROS_PER_TOKEN;
}

// Returns a Response to send back if the call should be refused, or null to go ahead.
// limiter: the rate limit binding name for this route.
export async function guardAI(req, limiter, micros) {
  let env;
  try {
    env = getCloudflareContext().env;
  } catch {
    // `next dev` has no Workers bindings. Never skip the guard in production.
    if (process.env.NODE_ENV !== "production") return null;
    return Response.json({ error: "AI is unavailable right now." }, { status: 503 });
  }

  const ip = req.headers.get("cf-connecting-ip") || "unknown";
  const { success } = await env[limiter].limit({ key: ip });
  if (!success) {
    return Response.json(
      { error: "Too many requests. Wait a minute and try again." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  const limitMicros = Math.round(Number(env.DAILY_AI_BUDGET_USD || "1") * 1_000_000);
  const budget = env.AI_BUDGET.get(env.AI_BUDGET.idFromName("global"));
  const { ok } = await budget.reserve(micros, limitMicros);
  if (!ok) {
    return Response.json(
      { error: "Synapse has hit today's AI limit. Try again tomorrow." },
      { status: 429 }
    );
  }
  return null;
}
