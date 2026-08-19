"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const go = () => {
    if (!email.includes("@")) return;
    setBusy(true);
    localStorage.setItem("synapse-user", email);
    window.dispatchEvent(new Event("synapse-auth"));
    setTimeout(() => router.push("/app"), 400);
  };
  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: "80px 20px" }}>
      <div className="card fade-in" style={{ padding: 32 }}>
        <h1 className="disp" style={{ fontWeight: 800, fontSize: 26 }}>Welcome back</h1>
        <p style={{ color: "var(--slate)", fontSize: 14.5, marginTop: 8 }}>
          New here? Same door — your workbench is created on first sign-in, seeded with example research so nothing starts empty.
        </p>
        <label className="eyebrow" htmlFor="email" style={{ display: "block", marginTop: 22, marginBottom: 6 }}>Email</label>
        <input id="email" className="inp" type="email" placeholder="you@university.edu" value={email}
          onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} />
        <button className="btn btn-ink" style={{ width: "100%", justifyContent: "center", marginTop: 16 }}
          disabled={!email.includes("@") || busy} onClick={go}>
          {busy ? <span className="spin" /> : "Continue"}
        </button>
        <div className="mono" style={{ fontSize: 11.5, color: "var(--faint)", marginTop: 14, textAlign: "center" }}>
          Demo auth — swap in your provider (Clerk, Auth.js, Supabase) before launch.
        </div>
      </div>
    </main>
  );
}
