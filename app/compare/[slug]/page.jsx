import Link from "next/link";
import { notFound } from "next/navigation";
import { APP, COMPETITORS, SITE_URL } from "../../../lib/data";
import Faq from "../../../components/Faq";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = COMPETITORS.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `Synapse vs ${c.name}: features, pricing & which is better in 2026`,
    description: `An honest side-by-side of Synapse and ${c.name}: capture, organization, synthesis, export, pricing, pros and cons — and which one fits your workflow.`,
    alternates: { canonical: `/compare/${c.slug}` },
    openGraph: {
      title: `Synapse vs ${c.name} (2026)`,
      description: `Features, pricing, pros and cons: Synapse vs ${c.name}, compared honestly.`,
    },
  };
}

const VERDICTS = {
  kortex: (c) => (
    <>If your workflow is <em>capture everything, everywhere</em> — X threads, LinkedIn posts, automation pipelines, team libraries — <strong>Kortex is the more complete platform</strong> and the category leader for good reason. If your workflow is <em>think hard across what you&apos;ve captured</em> — cited answers, annotation, portable Markdown — that layer is <span className="hi-mark"><strong>Synapse&apos;s entire reason to exist</strong></span>, and Kortex doesn&apos;t attempt it. Plenty of researchers will happily run both.</>
  ),
  close: (c) => (
    <>This one is genuinely close and depends on where you live. If you work entirely inside Gemini Notebook and want it improved in place, <strong>{c.name} is excellent</strong>. If you want a workbench you own — queryable, annotated, exportable, independent of any one product — <span className="hi-mark"><strong>Synapse is built for exactly that</strong></span>.</>
  ),
  "us-if-workbench": (c) => (
    <>{c.name} does its one job well, and if that job is your bottleneck, use it — it may even pair nicely with Synapse. But it stops where the thinking starts: no organization that travels with you, no cross-source answers, no export you own. For a durable research practice, <span className="hi-mark"><strong>Synapse is the stronger foundation</strong></span>.</>
  ),
};

export default async function ComparePage({ params }) {
  const { slug } = await params;
  const c = COMPETITORS.find((x) => x.slug === slug);
  if (!c) notFound();

  const rows = [
    ["Pricing", APP.price, c.price],
    ["Free option", APP.freeTier, c.freeTier],
    ["Platform", APP.platform, c.platform],
    ["Capture", APP.capture, c.capture],
    ["Cross-source Q&A with citations", APP.synthesis, c.synthesis],
    ["Organization", APP.org, c.org],
    ["Prompt library", APP.promptLib, c.promptLib],
    ["Export", APP.export, c.export],
  ];
  const synWins = new Set([4, 7]);
  const others = COMPETITORS.filter((x) => x.slug !== c.slug).slice(0, 3);

  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question", name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
          { "@type": "ListItem", position: 3, name: `Synapse vs ${c.name}`, item: `${SITE_URL}/compare/${c.slug}` },
        ],
      },
      {
        "@type": "Product",
        name: "Synapse",
        description: "AI research workbench with cited cross-source synthesis and Markdown export.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "48px 20px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <nav className="mono" style={{ fontSize: 12, color: "var(--faint)" }} aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/compare">Compare</Link> / <span style={{ color: "var(--ink)" }}>vs {c.name}</span>
      </nav>
      <h1 className="disp" style={{ fontSize: "clamp(28px,4.2vw,42px)", fontWeight: 800, marginTop: 16, letterSpacing: "-.015em", lineHeight: 1.1 }}>
        Synapse vs {c.name}: <span className="hi-mark">which is better in 2026?</span>
      </h1>
      <p style={{ fontSize: 16, color: "var(--slate)", marginTop: 14, lineHeight: 1.6 }}>
        {c.name} — {c.founded.charAt(0).toLowerCase() + c.founded.slice(1)}. Synapse is a web-based research workbench built around one idea: your sources should answer questions, with citations, and leave with you as Markdown. Here&apos;s the honest side-by-side.
      </p>

      <div className="cmp-wrap card" style={{ marginTop: 28, padding: "6px 4px" }}>
        <table className="cmp-table">
          <thead><tr><th></th><th>Synapse</th><th>{c.name}</th></tr></thead>
          <tbody>
            {rows.map(([label, a, b], i) => (
              <tr key={label}>
                <td>{label}</td>
                <td className={synWins.has(i) && b.startsWith("No") ? "win" : ""}>{a}</td>
                <td>{b.startsWith("No") ? <span className="red-under">{b}</span> : b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stack-mobile" style={{ display: "flex", gap: 18, marginTop: 26 }}>
        <div className="card" style={{ flex: 1, padding: 22 }}>
          <div className="eyebrow" style={{ color: "var(--green)" }}>{c.name} — strengths</div>
          <ul style={{ paddingLeft: 18, marginTop: 10, fontSize: 14.5, color: "var(--slate)", lineHeight: 1.7 }}>
            {c.pros.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <div className="card" style={{ flex: 1, padding: 22 }}>
          <div className="eyebrow" style={{ color: "var(--red)" }}>{c.name} — limitations</div>
          <ul style={{ paddingLeft: 18, marginTop: 10, fontSize: 14.5, color: "var(--slate)", lineHeight: 1.7 }}>
            {c.cons.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </div>

      <section className="card" style={{ marginTop: 26, padding: 26, borderColor: "var(--ink)", boxShadow: "5px 5px 0 var(--hi-soft)" }}>
        <div className="eyebrow">Verdict</div>
        <p style={{ fontSize: 15.5, lineHeight: 1.65, marginTop: 10 }}>{VERDICTS[c.verdict](c)}</p>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2 className="disp" style={{ fontSize: 26, fontWeight: 800 }}>Frequently asked questions</h2>
        <Faq faqs={c.faqs} />
      </section>

      <section className="card" style={{ marginTop: 36, padding: 28, textAlign: "center" }}>
        <div className="disp" style={{ fontWeight: 800, fontSize: 24 }}>Decide in two minutes, not two tabs</div>
        <p style={{ color: "var(--slate)", fontSize: 14.5, marginTop: 8 }}>
          The Synapse workbench is free to try — capture a source, ask a question across your research, watch the citations appear.
        </p>
        <Link href="/signin" className="btn btn-ink" style={{ marginTop: 16, display: "inline-flex" }}>Try Synapse free</Link>
      </section>

      <section style={{ marginTop: 32 }}>
        <div className="eyebrow">More comparisons</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
          {others.map((o) => (
            <Link key={o.slug} href={`/compare/${o.slug}`} className="tag" style={{ padding: "6px 14px", fontSize: 13, textDecoration: "none" }}>
              Synapse vs {o.name}
            </Link>
          ))}
          <Link href="/compare" className="tag" style={{ padding: "6px 14px", fontSize: 13, textDecoration: "none" }}>All comparisons →</Link>
        </div>
      </section>
    </main>
  );
}
