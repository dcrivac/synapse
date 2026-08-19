"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Nav() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  useEffect(() => {
    setUser(localStorage.getItem("synapse-user"));
    const onAuth = () => setUser(localStorage.getItem("synapse-user"));
    window.addEventListener("synapse-auth", onAuth);
    return () => window.removeEventListener("synapse-auth", onAuth);
  }, []);
  const signOut = () => {
    localStorage.removeItem("synapse-user");
    window.dispatchEvent(new Event("synapse-auth"));
    router.push("/");
  };
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(250,250,247,.92)", backdropFilter: "blur(8px)", borderBottom: "1.5px solid var(--line)" }}>
      <div className="wrap" style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 18 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <span aria-hidden style={{ width: 26, height: 26, borderRadius: 7, background: "var(--ink)", color: "var(--hi)", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 15 }}>S</span>
          <span className="disp" style={{ fontWeight: 800, fontSize: 19, letterSpacing: "-.01em" }}>Synapse</span>
        </Link>
        <div className="hide-mobile" style={{ display: "flex", gap: 4, marginLeft: 8 }}>
          <Link href="/" className="navlink">Product</Link>
          <Link href="/compare" className="navlink">Compare</Link>
          <Link href="/#pricing" className="navlink">Pricing</Link>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
          {user ? (
            <>
              <span className="mono hide-mobile" style={{ fontSize: 12, color: "var(--slate)" }}>{user}</span>
              <Link href="/app" className="btn btn-ink" style={{ padding: "8px 16px", fontSize: 14 }}>Open workbench</Link>
              <button className="btn btn-ghost" style={{ padding: "8px 12px", fontSize: 14 }} onClick={signOut}>Sign out</button>
            </>
          ) : (
            <>
              <Link href="/signin" className="navlink">Sign in</Link>
              <Link href="/signin" className="btn btn-ink" style={{ padding: "8px 16px", fontSize: 14 }}>Try Synapse free</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
