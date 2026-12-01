import { estimateMicros, guardAI } from "../../../lib/ai-guard";

export async function POST(req) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return Response.json({ error: "Server missing ANTHROPIC_API_KEY" }, { status: 500 });

  let payload;
  try { payload = await req.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }
  const text = String(payload?.text || "").slice(0, 4000);
  if (!text.trim()) return Response.json({ error: "text is required" }, { status: 400 });

  const refused = await guardAI(req, "CAPTURE_LIMIT", estimateMicros(text.length + 500, 300));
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
        max_tokens: 300,
        system: "You file research sources. JSON only.",
        messages: [{
          role: "user",
          content: `Content:\n"""${text}"""\n\nRespond with ONLY a JSON object, no markdown fences or preamble: {"title": "specific 4-8 word title", "tags": ["2-4 lowercase tags"], "origin": "best guess at the source, e.g. 'Claude', 'r/somesub', a site name, or 'pasted note'"}`,
        }],
      }),
    });
    const data = await res.json();
    if (data.error) return Response.json({ error: data.error.message || "Upstream error" }, { status: 502 });
    const raw = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
    let meta = null;
    try { meta = JSON.parse(raw.replace(/```json|```/g, "").trim()); } catch {}
    if (!meta) return Response.json({ error: "Could not parse tags" }, { status: 502 });
    return Response.json(meta);
  } catch (e) {
    return Response.json({ error: "Capture tagging failed" }, { status: 502 });
  }
}
