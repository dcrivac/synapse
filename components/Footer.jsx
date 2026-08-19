import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1.5px solid var(--line)", marginTop: 80 }}>
      <div className="wrap" style={{ padding: "36px 20px", display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="disp" style={{ fontWeight: 800, fontSize: 17 }}>Synapse</div>
          <div style={{ fontSize: 13, color: "var(--slate)", marginTop: 4 }}>Own your research. © 2026 Synapse.</div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 14 }}>
          <Link href="/compare" className="navlink">Comparisons</Link>
          <Link href="/#pricing" className="navlink">Pricing</Link>
          <Link href="/signin" className="navlink">Sign in</Link>
        </div>
      </div>
    </footer>
  );
}
