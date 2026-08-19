import Link from "next/link";
import { SITE_URL } from "../lib/data";

export const metadata = {
  title: "Synapse — The AI research workbench for Gemini Notebook power users",
  description:
    "Capture AI chats, articles and transcripts into one searchable workbench. Ask questions across your sources and get cited answers. Export Markdown you own. Free to start.",
  alternates: { canonical: "/" },
};

const jsonld = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Synapse",
  applicationCategory: "Productivity",
  operatingSystem: "Web",
  url: SITE_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const LIMITS = [
  ["Trapped insights", "Great AI conversations vanish into chat history, unconnected to anything."],
  ["Read-only sources", "You can chat with a source, but you can't mark it up or build on it."],
  ["Flat chaos", "No folders, no tags — a list of notebooks that gets messier weekly."],
  ["Locked in", "Your thinking lives in someone else's product, in their format."],
];
const WINS = [
  ["One searchable brain", "Every chat, article and transcript in one place, tagged and findable."],
  ["Cited answers", "Ask across your sources; every claim in the answer points back to a source."],
  ["Deep organization", "Folders, notebooks, tags and full-text search that scale with you."],
  ["Markdown you own", "One click exports any source or synthesis. No lock-in, ever."],
];
const STEPS = [
  ["Capture", "Paste any AI chat, article or transcript. Synapse titles, tags and summarizes it for you — automatically."],
  ["Ask", "Select sources and ask anything. The answer synthesizes across them and cites [1] [2] as it goes."],
  ["Own", "Export any source or answer as clean Markdown, ready for Obsidian, Notion, or your next notebook."],
];

export default function Landing() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />

      <section className="wrap" style={{ padding: "72px 20px 40px" }}>
        <div className="eyebrow fade-in">For researchers who refuse to lose an insight</div>
        <h1 className="disp fade-in" style={{ fontSize: "clamp(38px, 6vw, 66px)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-.02em", marginTop: 16, maxWidth: 820 }}>
          Your notebooks collect sources.<br />
          <span className="hi-mark">Synapse makes them think.</span>
        </h1>
        <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--slate)", maxWidth: 620, marginTop: 20 }}>
          Capture AI conversations, articles and transcripts into one searchable workbench. Ask a question across everything you&apos;ve saved — and get an answer that cites each source it used. Then export Markdown you actually own.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
          <Link href="/signin" className="btn btn-ink">Start free — no card needed</Link>
          <Link href="/compare" className="btn btn-ghost">See how it compares</Link>
        </div>
        <div className="mono" style={{ fontSize: 12.5, color: "var(--faint)", marginTop: 18 }}>
          Works alongside Gemini Notebook (formerly NotebookLM) · Kortex · any AI chat
        </div>
      </section>

      <section className="wrap" style={{ padding: "40px 20px" }}>
        <h2 className="disp" style={{ fontSize: "clamp(26px,3.6vw,38px)", fontWeight: 800, letterSpacing: "-.01em" }}>
          Notebooks are where sources go. <span className="red-under">Too often, it&apos;s where they stop.</span>
        </h2>
        <div className="stack-mobile" style={{ display: "flex", gap: 20, marginTop: 30 }}>
          <div className="card" style={{ flex: 1, padding: 26 }}>
            <div className="eyebrow" style={{ color: "var(--red)" }}>The limitation</div>
            {LIMITS.map(([t, d]) => (
              <div key={t} style={{ padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
                <div style={{ fontWeight: 600 }} className="red-under">{t}</div>
                <div style={{ fontSize: 14.5, color: "var(--slate)", marginTop: 4 }}>{d}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ flex: 1, padding: 26, borderColor: "var(--ink)", boxShadow: "5px 5px 0 var(--hi-soft)" }}>
            <div className="eyebrow">The workbench</div>
            {WINS.map(([t, d]) => (
              <div key={t} style={{ padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
                <div style={{ fontWeight: 600 }}><span className="hi-mark">{t}</span></div>
                <div style={{ fontSize: 14.5, color: "var(--slate)", marginTop: 4 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ padding: "48px 20px" }}>
        <div className="eyebrow">How it works</div>
        <div className="stack-mobile" style={{ display: "flex", gap: 18, marginTop: 18 }}>
          {STEPS.map(([t, d], i) => (
            <div key={t} className="card card-hover" style={{ flex: 1, padding: 24 }}>
              <div className="mono" style={{ fontSize: 12, color: "var(--faint)" }}>{String(i + 1).padStart(2, "0")}</div>
              <div className="disp" style={{ fontWeight: 700, fontSize: 21, marginTop: 8 }}>{t}</div>
              <div style={{ fontSize: 14.5, color: "var(--slate)", marginTop: 8, lineHeight: 1.55 }}>{d}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="wrap" style={{ padding: "48px 20px" }}>
        <h2 className="disp" style={{ fontSize: "clamp(26px,3.6vw,38px)", fontWeight: 800 }}>
          Simple pricing. <span className="hi-mark">Own it either way.</span>
        </h2>
        <div className="stack-mobile" style={{ display: "flex", gap: 20, marginTop: 26 }}>
          <div className="card" style={{ flex: 1, padding: 28 }}>
            <div className="disp" style={{ fontWeight: 800, fontSize: 22 }}>Free</div>
            <div className="disp" style={{ fontSize: 34, fontWeight: 800, marginTop: 8 }}>$0</div>
            <ul style={{ marginTop: 16, paddingLeft: 18, color: "var(--slate)", fontSize: 14.5, lineHeight: 2 }}>
              <li>Full workbench, up to 50 sources</li>
              <li>AI capture (auto title, tags, summary)</li>
              <li>10 syntheses per day</li>
              <li>Markdown export, always</li>
            </ul>
            <Link href="/signin" className="btn btn-ghost" style={{ marginTop: 16, display: "inline-flex" }}>Start free</Link>
          </div>
          <div className="card" style={{ flex: 1, padding: 28, borderColor: "var(--ink)", boxShadow: "5px 5px 0 var(--hi-soft)" }}>
            <div className="disp" style={{ fontWeight: 800, fontSize: 22 }}>Pro <span className="tag" style={{ marginLeft: 6 }}>popular</span></div>
            <div className="disp" style={{ fontSize: 34, fontWeight: 800, marginTop: 8 }}>$39<span style={{ fontSize: 16, color: "var(--slate)" }}>/year</span></div>
            <ul style={{ marginTop: 16, paddingLeft: 18, color: "var(--slate)", fontSize: 14.5, lineHeight: 2 }}>
              <li>Unlimited sources, folders and tags</li>
              <li>Unlimited syntheses</li>
              <li>Full-notebook Markdown export</li>
              <li>Priority support</li>
            </ul>
            <Link href="/signin" className="btn btn-ink" style={{ marginTop: 16, display: "inline-flex" }}>Unlock Pro</Link>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ padding: "48px 20px 20px", textAlign: "center" }}>
        <h2 className="disp" style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 800 }}>
          Stop renting your brain. <span className="hi-mark">Start owning it.</span>
        </h2>
        <div style={{ marginTop: 22 }}>
          <Link href="/signin" className="btn btn-ink">Try the workbench free</Link>
        </div>
        <div style={{ marginTop: 14, fontSize: 14 }}>
          <Link href="/compare" style={{ color: "var(--slate)" }}>Synapse vs Kortex, NotebookLM Tools, Web Importer and more →</Link>
        </div>
      </section>
    </main>
  );
}
