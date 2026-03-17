"use client";

import { useState } from "react";
import { PhrasePair } from "@/types";

export default function CartaoPalavra({ frase }: { frase: PhrasePair }) {
  const [virado, setVirado] = useState(false);

  const ptSize = frase.portuguese.length > 70 ? 15 : frase.portuguese.length > 40 ? 18 : 24;
  const enSize = frase.english.length > 70 ? 14 : frase.english.length > 40 ? 16 : 20;

  return (
    <div
      onClick={() => setVirado(!virado)}
      style={{ perspective: "1000px", cursor: "pointer", userSelect: "none" }}
    >
      <div style={{
        position: "relative", width: "100%", height: 200,
        transformStyle: "preserve-3d",
        transform: virado ? "rotateY(180deg)" : "rotateY(0deg)",
        transition: "transform 0.45s ease",
      }}>
        {/* Front — Portuguese */}
        <div style={{
          position: "absolute", inset: 0,
          background: "var(--blue)",
          border: "0.5px solid rgba(26,26,46,0.08)",
          borderRadius: "var(--radius)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          backfaceVisibility: "hidden", padding: 28,
        }}>
          <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 12 }}>Português</p>
          <p className="t-title" style={{ fontSize: ptSize, textAlign: "center", lineHeight: 1.35 }}>
            {frase.portuguese}
          </p>
          <p className="t-caps" style={{ color: "rgba(26,26,46,0.35)", marginTop: 16 }}>Toca para ver</p>
        </div>

        {/* Back — English */}
        <div style={{
          position: "absolute", inset: 0,
          background: "var(--green)",
          border: "0.5px solid rgba(26,26,46,0.08)",
          borderRadius: "var(--radius)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          backfaceVisibility: "hidden", transform: "rotateY(180deg)", padding: 28,
        }}>
          <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 12 }}>English</p>
          <p className="t-title" style={{ fontSize: enSize, textAlign: "center", lineHeight: 1.35 }}>
            {frase.english}
          </p>
        </div>
      </div>
    </div>
  );
}
