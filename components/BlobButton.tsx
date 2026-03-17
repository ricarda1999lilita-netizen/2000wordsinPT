"use client";
import { useState } from "react";
import Link from "next/link";

type Size      = "sm" | "md" | "lg";
type Shape     = "blob" | "rounded" | "pill";
type Intensity = "low" | "medium" | "high";
type Theme     = "yellow" | "coral" | "green" | "blue";

const THEMES: Record<Theme, { bg: string; text: string; glow: string }> = {
  yellow: { bg: "#FFD84D", text: "#0E4A67", glow: "rgba(255,216,77,0.55)"  },
  coral:  { bg: "#F26A4B", text: "#fff",    glow: "rgba(242,106,75,0.45)"  },
  green:  { bg: "#6CCF9F", text: "#0E4A67", glow: "rgba(108,207,159,0.50)" },
  blue:   { bg: "#0E4A67", text: "#fff",    glow: "rgba(14,74,103,0.40)"   },
};

const SIZES: Record<Size, { fontSize: number; padding: string; minWidth: number }> = {
  sm: { fontSize: 15, padding: "13px 30px", minWidth: 150 },
  md: { fontSize: 20, padding: "18px 44px", minWidth: 210 },
  lg: { fontSize: 26, padding: "22px 58px", minWidth: 270 },
};

const BORDER_RADIUS: Record<Shape, string | undefined> = {
  blob:    undefined,   // animation handles border-radius
  rounded: "22px",
  pill:    "999px",
};

// CSS animation class names defined in globals.css
const ANIM_CLASS: Record<Shape, Record<Intensity, string>> = {
  blob:    { low: "blob-btn-low",    medium: "blob-btn-medium",    high: "blob-btn-high"    },
  rounded: { low: "float-btn-low",   medium: "float-btn-medium",   high: "float-btn-high"   },
  pill:    { low: "float-btn-low",   medium: "float-btn-medium",   high: "float-btn-high"   },
};

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      padding: "4px 11px",
      borderRadius: 8,
      fontSize: 12,
      fontWeight: active ? 500 : 400,
      background: active ? "var(--text)" : "#f2f2f4",
      color: active ? "#fff" : "rgba(26,26,46,0.55)",
      border: "none",
      cursor: "pointer",
      transition: "background 0.15s ease, color 0.15s ease",
    }}>
      {label}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <span style={{
        fontSize: 10, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase",
        color: "rgba(26,26,46,0.38)", width: 68, flexShrink: 0,
      }}>
        {label}
      </span>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{children}</div>
    </div>
  );
}

export default function BlobButton() {
  const [showPanel, setShowPanel] = useState(false);
  const [size,      setSize]      = useState<Size>("md");
  const [shape,     setShape]     = useState<Shape>("blob");
  const [intensity, setIntensity] = useState<Intensity>("medium");
  const [theme,     setTheme]     = useState<Theme>("yellow");
  const [hovered,   setHovered]   = useState(false);

  const t   = THEMES[theme];
  const s   = SIZES[size];
  const cls = ANIM_CLASS[shape][intensity];
  const br  = BORDER_RADIUS[shape];

  const shadow      = `0 6px 28px ${t.glow}, 0 2px 8px ${t.glow}`;
  const shadowHover = `0 14px 44px ${t.glow}, 0 4px 16px ${t.glow}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <Link href="/exercises" style={{ textDecoration: "none" }}>
        <button
          className={cls}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            background:   t.bg,
            color:        t.text,
            border:       "none",
            borderRadius: br,
            padding:      s.padding,
            fontSize:     s.fontSize,
            fontWeight:   700,
            minWidth:     s.minWidth,
            cursor:       "pointer",
            letterSpacing: "0.01em",
            boxShadow:    hovered ? shadowHover : shadow,
            transform:    hovered ? "scale(1.07) translateY(-5px)" : undefined,
            animationPlayState: hovered ? "paused" : "running",
            transition:   "box-shadow 0.25s ease, transform 0.25s ease",
            WebkitFontSmoothing: "antialiased",
          } as React.CSSProperties}
        >
          <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span>Exercícios</span>
            <span style={{ fontSize: "0.54em", fontWeight: 400, opacity: 0.65, letterSpacing: "0.02em" }}>
              Exercises
            </span>
          </span>
        </button>
      </Link>

      {/* Dev panel toggle */}
      <button
        onClick={() => setShowPanel(p => !p)}
        aria-expanded={showPanel}
        style={{
          background: "transparent",
          border: "0.5px solid var(--border)",
          borderRadius: 8,
          padding: "4px 12px",
          fontSize: 11,
          color: "rgba(26,26,46,0.38)",
          cursor: "pointer",
          letterSpacing: "0.04em",
        }}
      >
        {showPanel ? "fechar ↑" : "⚙ personalizar"}
      </button>

      {showPanel && (
        <div style={{
          background: "#fff",
          border: "0.5px solid var(--border)",
          borderRadius: 14,
          padding: "16px 20px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}>
          <Row label="Tamanho">
            {(["sm", "md", "lg"] as Size[]).map(v => (
              <Chip key={v} active={size === v} onClick={() => setSize(v)}
                label={{ sm: "pequeno", md: "médio", lg: "grande" }[v]} />
            ))}
          </Row>
          <Row label="Forma">
            {(["blob", "rounded", "pill"] as Shape[]).map(v => (
              <Chip key={v} active={shape === v} onClick={() => setShape(v)}
                label={{ blob: "orgânico", rounded: "arredondado", pill: "pílula" }[v]} />
            ))}
          </Row>
          <Row label="Animação">
            {(["low", "medium", "high"] as Intensity[]).map(v => (
              <Chip key={v} active={intensity === v} onClick={() => setIntensity(v)}
                label={{ low: "suave", medium: "médio", high: "intenso" }[v]} />
            ))}
          </Row>
          <Row label="Cor">
            <div style={{ display: "flex", gap: 8 }}>
              {(["yellow", "coral", "green", "blue"] as Theme[]).map(v => (
                <button
                  key={v}
                  onClick={() => setTheme(v)}
                  title={v}
                  style={{
                    width: 26, height: 26, borderRadius: "50%",
                    background: THEMES[v].bg,
                    border: theme === v
                      ? "2.5px solid var(--text)"
                      : "2px solid rgba(26,26,46,0.12)",
                    cursor: "pointer",
                    outline: "none",
                    transition: "border 0.15s ease",
                  }}
                />
              ))}
            </div>
          </Row>
        </div>
      )}
    </div>
  );
}
