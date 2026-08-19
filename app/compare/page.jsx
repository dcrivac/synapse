import Link from "next/link";
import { COMPETITORS, SITE_URL } from "../../lib/data";

export const metadata = {
  title: "Synapse vs the best NotebookLM extensions & alternatives (2026)",
  description:
    "Honest, side-by-side comparisons of Synapse against Kortex, NotebookLM Web Importer, NotebookLM Tools, WebSync, ExtendLM, Ultra Exporter and Kaptex. Features, pricing, and which to pick.",
  alternates: { canonical: "/compare" },
};

const jsonld = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
  ],
};

export default function CompareHub() {
  return (
    <main className="wrap" style={{ padding: "56px 20px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <div className="eyebrow">Compare</div>
      <h1 className="disp" style={{ fontSize: "clamp(30px,4.5vw,46px)", fontWeight: 800, marginTop: 12, letterSpacing: "-.015em" }}>
        Every serious tool in this category, <span className="hi-mark">compared honestly.</span>
      </h1>
      <p style={{ fontSize: 16.5, color: "var(--slate)", maxWidth: 640, marginTop: 14, lineHeight: 1.6 }}>
        The Gemini Notebook companion space is crowded: importers, exporters, organizers, and full platforms. These pages compare Synapse against each — and we tell you plainly when a rival is the better pick for your workflow.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16, marginTop: 32 }}>
        {COMPETITORS.map((c) => (
          <Link key={c.slug} href={`/compare/${c.slug}`} className="card card-hover" style={{ padding: 22, textDecoration: "none", display: "block" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--faint)" }}>synapse vs</div>
            <div className="disp" style={{ fontWeight: 800, fontSize: 21, marginTop: 4 }}>{c.name}</div>
            <p style={{ fontSize: 13.5, color: "var(--slate)", marginTop: 8, lineHeight: 1.55 }}>{c.founded}.</p>
            <div className="mono" style={{ fontSize: 12, marginTop: 12, fontWeight: 500 }}>Read the comparison →</div>
          </Link>
        ))}
      </div>
      <div className="card" style={{ marginTop: 36, padding: 26, textAlign: "center" }}>
        <div className="disp" style={{ fontWeight: 800, fontSize: 22 }}>Easier to just try it?</div>
        <p style={{ color: "var(--slate)", fontSize: 14.5, marginTop: 6 }}>
          The workbench is free to start, seeded with sample research, and takes under a minute.
        </p>
        <Link href="/signin" className="btn btn-ink" style={{ marginTop: 14, display: "inline-flex" }}>Try Synapse free</Link>
      </div>
    </main>
  );
}
