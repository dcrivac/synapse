"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SEED } from "../../lib/data";

function downloadMD(name, text) {
  const blob = new Blob([text], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}
const sourceMD = (s) =>
  `# ${s.title}\n\n> ${s.kind} · ${s.origin} · ${s.date} · tags: ${s.tags.join(", ")}\n\n${s.body}\n`;

function Modal({ children, close, wide }) {
  return (
    <div onClick={close} style={{ position: "fixed", inset: 0, background: "rgba(22,24,29,.45)", zIndex: 100, display: "grid", placeItems: "center", padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} className="card fade-in" style={{ width: "100%", maxWidth: wide ? 640 : 520, padding: 26, maxHeight: "88vh", overflowY: "auto" }}>
        {children}
      </div>
    </div>
  );
}

export default function WorkbenchPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [data, setData] = useState(SEED);
  const [activeNb, setActiveNb] = useState(SEED.notebooks[0].id);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState({});
  const [capOpen, setCapOpen] = useState(false);
  const [promptsOpen, setPromptsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");
  const loaded = useRef(false);

  useEffect(() => {
    if (!localStorage.getItem("synapse-user")) { router.replace("/signin"); return; }
    try {
      const raw = localStorage.getItem("synapse-data");
      if (raw) setData(JSON.parse(raw));
    } catch {}
    loaded.current = true;
    setReady(true);
  }, [router]);

  useEffect(() => {
    if (!loaded.current) return;
    const t = setTimeout(() => localStorage.setItem("synapse-data", JSON.stringify(data)), 500);
    return () => clearTimeout(t);
  }, [data]);

  if (!ready) return null;

  const nb = data.notebooks.find((n) => n.id === activeNb);
  const q = query.trim().toLowerCase();
  const visible = data.sources.filter((s) =>
    q ? (s.title + s.body + s.tags.join(" ")).toLowerCase().includes(q) : s.notebookId === activeNb
  );
  const chosen = data.sources.filter((s) => selected[s.id]);
  const toggle = (id) => setSelected((p) => ({ ...p, [id]: !p[id] }));

  const synthesize = async () => {
    if (!question.trim() || chosen.length === 0) return;
    setThinking(true); setError(""); setAnswer(null);
    try {
      const res = await fetch("/api/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, sources: chosen.map((s) => ({ title: s.title, kind: s.kind, origin: s.origin, body: s.body })) }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || "Synthesis failed");
      setAnswer({ q: question, text: out.text, cites: chosen.map((s) => s.title) });
    } catch (e) { setError(e.message || "Synthesis failed — try again."); }
    setThinking(false);
  };

  return (
    <main style={{ maxWidth: 1220, margin: "0 auto", padding: "24px 16px", display: "flex", gap: 18 }} className="stack-mobile">
      <aside style={{ width: 230, flexShrink: 0 }}>
        <button className="btn btn-ink" style={{ width: "100%", justifyContent: "center", marginBottom: 14 }} onClick={() => setCapOpen(true)}>+ Capture source</button>
        <input className="inp" placeholder="Search everything…" value={query} onChange={(e) => setQuery(e.target.value)} style={{ marginBottom: 16, fontSize: 14 }} />
        {data.folders.map((f) => (
          <div key={f.id} style={{ marginBottom: 14 }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>{f.name}</div>
            {data.notebooks.filter((n) => n.folderId === f.id).map((n) => (
              <button key={n.id} onClick={() => { setActiveNb(n.id); setQuery(""); }}
                style={{ display: "block", width: "100%", textAlign: "left", fontFamily: "var(--font-body)", fontSize: 14.5, fontWeight: activeNb === n.id && !q ? 600 : 400, padding: "7px 10px", borderRadius: 8, border: "none", cursor: "pointer", background: activeNb === n.id && !q ? "var(--hi-soft)" : "transparent", color: "var(--ink)" }}>
                {n.name}{" "}
                <span className="mono" style={{ fontSize: 11, color: "var(--faint)" }}>
                  {data.sources.filter((s) => s.notebookId === n.id).length}
                </span>
              </button>
            ))}
          </div>
        ))}
        <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", fontSize: 13.5, padding: "9px 12px" }} onClick={() => setPromptsOpen(true)}>
          Prompt library ({data.prompts.length})
        </button>
        <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", fontSize: 13.5, padding: "9px 12px", marginTop: 8 }}
          onClick={() => downloadMD(`${(nb?.name || "notebook").replace(/\s+/g, "-").toLowerCase()}.md`, data.sources.filter((s) => s.notebookId === activeNb).map(sourceMD).join("\n---\n\n"))}>
          Export notebook .md
        </button>
      </aside>

      <section style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
          <h1 className="disp" style={{ fontSize: 26, fontWeight: 800 }}>{q ? `Search: “${query}”` : nb?.name || "Sources"}</h1>
          <span className="mono" style={{ fontSize: 12, color: "var(--faint)" }}>{visible.length} source{visible.length !== 1 ? "s" : ""}</span>
        </div>
        {visible.length === 0 && (
          <div className="card" style={{ padding: 32, marginTop: 16, textAlign: "center", color: "var(--slate)" }}>
            Nothing here yet. Capture your first source — paste any AI chat or article and Synapse will file it for you.
          </div>
        )}
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {visible.map((s) => (
            <article key={s.id} className="card card-hover" style={{ padding: 18, borderColor: selected[s.id] ? "var(--ink)" : "var(--line)", background: selected[s.id] ? "#FFFDF2" : "var(--panel)" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <input type="checkbox" checked={!!selected[s.id]} onChange={() => toggle(s.id)}
                  style={{ marginTop: 5, accentColor: "var(--ink)", width: 15, height: 15, cursor: "pointer" }} aria-label={`Select ${s.title}`} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--faint)" }}>{s.kind} · {s.origin} · {s.date}</div>
                  <h3 style={{ fontSize: 16.5, fontWeight: 600, marginTop: 3 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--slate)", marginTop: 6, lineHeight: 1.55 }}>
                    {s.body.length > 220 ? s.body.slice(0, 220) + "…" : s.body}
                  </p>
                  <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap", alignItems: "center" }}>
                    {s.tags.map((t) => <span key={t} className="tag">#{t}</span>)}
                    <button onClick={() => downloadMD(s.title.replace(/\s+/g, "-").toLowerCase() + ".md", sourceMD(s))}
                      style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 11.5, background: "none", border: "none", color: "var(--slate)", cursor: "pointer", textDecoration: "underline" }}>
                      export .md
                    </button>
                    <button onClick={() => setData((d) => ({ ...d, sources: d.sources.filter((x) => x.id !== s.id) }))}
                      style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, background: "none", border: "none", color: "var(--red)", cursor: "pointer" }}>
                      delete
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside style={{ width: 340, flexShrink: 0 }}>
        <div className="card" style={{ padding: 20, position: "sticky", top: 84 }}>
          <div className="eyebrow">Synthesize</div>
          <div style={{ fontSize: 13.5, color: "var(--slate)", marginTop: 6 }}>
            {chosen.length === 0 ? "Tick sources on the left, then ask a question across them." : (
              <>Asking across <span className="hi-mark" style={{ fontWeight: 600 }}>{chosen.length} source{chosen.length > 1 ? "s" : ""}</span></>
            )}
          </div>
          <textarea className="inp" style={{ marginTop: 12, minHeight: 84, fontSize: 14 }}
            placeholder="e.g. What do my sources agree is the highest-leverage RAG improvement?"
            value={question} onChange={(e) => setQuestion(e.target.value)} />
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button className="btn btn-ink" style={{ flex: 1, justifyContent: "center" }}
              disabled={thinking || !question.trim() || chosen.length === 0} onClick={synthesize}>
              {thinking ? <><span className="spin" /> Reading sources…</> : "Ask across sources"}
            </button>
            <button className="btn btn-ghost" style={{ padding: "12px 14px" }} title="Insert a saved prompt" onClick={() => setPromptsOpen(true)}>/</button>
          </div>
          {error && <div style={{ marginTop: 12, fontSize: 13.5, color: "var(--red)" }}>{error}</div>}
          {answer && (
            <div className="fade-in" style={{ marginTop: 16, borderTop: "1.5px solid var(--line)", paddingTop: 14 }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--faint)" }}>Q: {answer.q}</div>
              <div style={{ fontSize: 14, lineHeight: 1.6, marginTop: 8, whiteSpace: "pre-wrap" }}>
                {answer.text.split(/(\[\d+\])/g).map((part, i) =>
                  /^\[\d+\]$/.test(part)
                    ? <span key={i} className="hi-mark mono" style={{ fontSize: 11.5, fontWeight: 600 }} title={answer.cites[parseInt(part.slice(1)) - 1] || ""}>{part}</span>
                    : part
                )}
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: "var(--faint)", marginTop: 10 }}>
                {answer.cites.map((c, i) => <div key={i}>[{i + 1}] {c}</div>)}
              </div>
              <button className="btn btn-ghost" style={{ marginTop: 10, fontSize: 13, padding: "8px 12px" }}
                onClick={() => downloadMD("synthesis.md", `# ${answer.q}\n\n${answer.text}\n\n## Sources\n${answer.cites.map((c, i) => `${i + 1}. ${c}`).join("\n")}\n`)}>
                Export answer .md
              </button>
            </div>
          )}
        </div>
      </aside>

      {capOpen && <CaptureModal data={data} setData={setData} activeNb={activeNb} close={() => setCapOpen(false)} />}
      {promptsOpen && (
        <PromptModal data={data} setData={setData} insert={(p) => { setQuestion(p); setPromptsOpen(false); }} close={() => setPromptsOpen(false)} />
      )}
    </main>
  );
}

function CaptureModal({ data, setData, activeNb, close }) {
  const [text, setText] = useState("");
  const [kind, setKind] = useState("AI chat");
  const [nbId, setNbId] = useState(activeNb || data.notebooks[0]?.id);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const save = async () => {
    if (!text.trim()) return;
    setBusy(true); setErr("");
    let meta = null;
    try {
      const res = await fetch("/api/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.slice(0, 4000) }),
      });
      if (res.ok) meta = await res.json();
      else setErr("AI tagging unavailable — saved with a plain title.");
    } catch { setErr("AI tagging unavailable — saved with a plain title."); }
    const s = {
      id: "s" + Date.now(), notebookId: nbId, kind,
      origin: meta?.origin || "pasted",
      title: meta?.title || text.slice(0, 48).trim() + "…",
      tags: Array.isArray(meta?.tags) && meta.tags.length ? meta.tags.slice(0, 4) : ["untagged"],
      date: new Date().toISOString().slice(0, 10), body: text.trim(),
    };
    setData((d) => ({ ...d, sources: [s, ...d.sources] }));
    setBusy(false); close();
  };
  return (
    <Modal close={close} wide>
      <div className="disp" style={{ fontWeight: 800, fontSize: 22 }}>Capture a source</div>
      <p style={{ fontSize: 13.5, color: "var(--slate)", marginTop: 6 }}>
        Paste an AI conversation, article, transcript or note. Synapse titles and tags it automatically.
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
        <select className="inp" style={{ flex: 1, minWidth: 140 }} value={kind} onChange={(e) => setKind(e.target.value)}>
          {["AI chat", "Web page", "YouTube", "Reddit", "Note"].map((k) => <option key={k}>{k}</option>)}
        </select>
        <select className="inp" style={{ flex: 1, minWidth: 140 }} value={nbId} onChange={(e) => setNbId(e.target.value)}>
          {data.notebooks.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
        </select>
      </div>
      <textarea className="inp" style={{ marginTop: 12, minHeight: 180 }} placeholder="Paste content here…" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
      {err && <div style={{ fontSize: 13, color: "var(--red)", marginTop: 8 }}>{err}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 14, justifyContent: "flex-end" }}>
        <button className="btn btn-ghost" onClick={close}>Cancel</button>
        <button className="btn btn-ink" disabled={!text.trim() || busy} onClick={save}>
          {busy ? <><span className="spin" /> Filing…</> : "Save source"}
        </button>
      </div>
    </Modal>
  );
}

function PromptModal({ data, setData, insert, close }) {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  return (
    <Modal close={close} wide>
      <div className="disp" style={{ fontWeight: 800, fontSize: 22 }}>Prompt library</div>
      <p style={{ fontSize: 13.5, color: "var(--slate)", marginTop: 6 }}>
        Save your best questions once. Insert them into any synthesis with one click.
      </p>
      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {data.prompts.map((p) => (
          <div key={p.id} className="card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{p.name}</div>
              <div style={{ fontSize: 13, color: "var(--slate)", marginTop: 3 }}>{p.body}</div>
            </div>
            <button className="btn btn-ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={() => insert(p.body)}>Insert</button>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1.5px solid var(--line)", marginTop: 18, paddingTop: 14 }}>
        <div className="eyebrow">Add a prompt</div>
        <input className="inp" style={{ marginTop: 8 }} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <textarea className="inp" style={{ marginTop: 8, minHeight: 70 }} placeholder="Prompt text" value={body} onChange={(e) => setBody(e.target.value)} />
        <button className="btn btn-ink" style={{ marginTop: 10 }} disabled={!name.trim() || !body.trim()}
          onClick={() => { setData((d) => ({ ...d, prompts: [...d.prompts, { id: "p" + Date.now(), name: name.trim(), body: body.trim() }] })); setName(""); setBody(""); }}>
          Save prompt
        </button>
      </div>
    </Modal>
  );
}
