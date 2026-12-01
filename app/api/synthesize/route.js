import { estimateMicros, guardAI } from "../../../lib/ai-guard";

export async function POST(req) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return Response.json({ error: "Server missing ANTHROPIC_API_KEY" }, { status: 500 });

  let payload;
  try { payload = await req.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }
  const { question, sources } = payload || {};
  if (!question || !Array.isArray(sources) || sources.length === 0) {
    return Response.json({ error: "question and sources are required" }, { status: 400 });
  }

  const srcBlock = sources
    .slice(0, 12)
    .map((s, i) => `[${i + 1}] "${s.title}" (${s.kind}, ${s.origin}):\n${String(s.body).slice(0, 6000)}`)
    .join("\n\n");
  const q = String(question).slice(0, 1000);

  const refused = await guardAI(req, "SYNTH_LIMIT", estimateMicros(srcBlock.length + q.length + 500, 700));
  if (refused) return refused;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 700,
        system: "You are the synthesis engine of a research workbench. Precise, grounded, no filler.",
        messages: [{
          role: "user",
          content: `Sources:\n\n${srcBlock}\n\nQuestion: ${q}\n\nAnswer using ONLY these sources. Cite with bracketed numbers like [1] after each claim. If the sources disagree or don't cover something, say so plainly. Keep it under 250 words.`,
        }],
      }),
    });
    const data = await res.json();
    if (data.error) return Response.json({ error: data.error.message || "Upstream error" }, { status: 502 });
    const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
    return Response.json({ text });
  } catch (e) {
    return Response.json({ error: "Synthesis failed — try again." }, { status: 502 });
  }
}
