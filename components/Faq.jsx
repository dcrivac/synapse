"use client";
import { useState } from "react";

export default function Faq({ faqs }) {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ marginTop: 8 }}>
      {faqs.map((f, i) => (
        <div key={i} style={{ borderBottom: "1px solid var(--line)" }}>
          <div className="faq-q" role="button" tabIndex={0}
            onClick={() => setOpen(open === i ? null : i)}
            onKeyDown={(e) => e.key === "Enter" && setOpen(open === i ? null : i)}>
            {f.q}
            <span className="mono" style={{ color: "var(--faint)" }}>{open === i ? "–" : "+"}</span>
          </div>
          {open === i && (
            <p className="fade-in" style={{ fontSize: 14.5, color: "var(--slate)", lineHeight: 1.65, paddingBottom: 16 }}>{f.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}
