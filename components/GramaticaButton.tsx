"use client";

import { useState } from "react";
import Link from "next/link";

const BG    = "#2D7D5A";
const TEXT  = "#ffffff";
const GLOW  = "rgba(45,125,90,0.45)";
const GLOW_H = "rgba(45,125,90,0.65)";

export default function GramaticaButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href="/gramatica" style={{ textDecoration: "none", display: "block" }}>
      <button
        className="blob-btn-low"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: "100%",
          background:   BG,
          color:        TEXT,
          border:       "none",
          padding:      "18px 24px",
          fontSize:     20,
          fontWeight:   700,
          cursor:       "pointer",
          letterSpacing: "0.01em",
          boxShadow:    hovered
            ? `0 14px 44px ${GLOW_H}, 0 4px 16px ${GLOW}`
            : `0 6px 28px ${GLOW}, 0 2px 8px ${GLOW}`,
          transform:    hovered ? "scale(1.05) translateY(-4px)" : undefined,
          animationPlayState: hovered ? "paused" : "running",
          transition:   "box-shadow 0.25s ease, transform 0.25s ease",
          WebkitFontSmoothing: "antialiased",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
        } as React.CSSProperties}
      >
        <span style={{ fontSize: 26, lineHeight: 1, marginBottom: 2 }}>📖</span>
        <span>Gramática</span>
        <span style={{ fontSize: 11, fontWeight: 400, opacity: 0.55, color: "#fff", letterSpacing: "0.04em" }}>
          Grammar
        </span>
      </button>
    </Link>
  );
}
