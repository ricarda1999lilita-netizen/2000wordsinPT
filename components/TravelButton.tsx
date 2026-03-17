"use client";

import { useState } from "react";
import Link from "next/link";

const BG    = "#0E4A67";
const TEXT  = "#FFD84D";
const GLOW  = "rgba(14, 74, 103, 0.5)";
const GLOW_H = "rgba(14, 74, 103, 0.7)";

export default function TravelButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Link href="/travel-through-history" style={{ textDecoration: "none" }}>
        <button
          className="blob-btn-medium"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            background:   BG,
            color:        TEXT,
            border:       "none",
            padding:      "18px 44px",
            fontSize:     20,
            fontWeight:   700,
            minWidth:     240,
            cursor:       "pointer",
            letterSpacing: "0.01em",
            boxShadow:    hovered
              ? `0 14px 44px ${GLOW_H}, 0 4px 16px ${GLOW}`
              : `0 6px 28px ${GLOW}, 0 2px 8px ${GLOW}`,
            transform:    hovered ? "scale(1.07) translateY(-5px)" : undefined,
            animationPlayState: hovered ? "paused" : "running",
            transition:   "box-shadow 0.25s ease, transform 0.25s ease",
            WebkitFontSmoothing: "antialiased",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          } as React.CSSProperties}
        >
          <span style={{ fontSize: 28, lineHeight: 1, marginBottom: 2 }}>🗺️</span>
          <span>Travel Through History</span>
          <span style={{
            fontSize: 11,
            fontWeight: 400,
            opacity: 0.55,
            color: "#fff",
            letterSpacing: "0.04em",
          }}>
            Viajar através da história
          </span>
        </button>
      </Link>
    </div>
  );
}
