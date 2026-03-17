"use client";

import { useState } from "react";
import Link from "next/link";
import HomeButton from "@/components/HomeButton";

const CATEGORIES = [
  {
    href:      "/exercises/body-parts",
    label:     "Partes do Corpo",
    english:   "Body Parts",
    icon:      "🧍",
    bg:        "#6CCF9F",
    text:      "#0E4A67",
    glow:      "rgba(108,207,159,0.55)",
    animClass: "blob-btn-medium",
    desc:      "Vocabulário do corpo humano",
  },
  {
    href:      "/exercises/numbers",
    label:     "Exercícios Numéricos",
    english:   "Number Exercises",
    icon:      "🔢",
    bg:        "#FFD84D",
    text:      "#0E4A67",
    glow:      "rgba(255,216,77,0.55)",
    animClass: "float-btn-medium",
    desc:      "Números em português",
  },
] as const;

function CategoryCard({
  href, label, english, icon, bg, text, glow, animClass, desc,
}: typeof CATEGORIES[number]) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={href} style={{ textDecoration: "none", flex: "1 1 200px", minWidth: 0 }}>
      <button
        className={animClass}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: "100%",
          background: bg,
          color: text,
          border: "none",
          padding: "36px 20px 28px",
          fontSize: 18,
          fontWeight: 700,
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          boxShadow: hovered ? `0 16px 44px ${glow}` : `0 6px 24px ${glow}`,
          transform: hovered ? "scale(1.06) translateY(-5px)" : undefined,
          animationPlayState: hovered ? "paused" : "running",
          transition: "box-shadow 0.25s ease, transform 0.25s ease",
          WebkitFontSmoothing: "antialiased",
        } as React.CSSProperties}
      >
        <span style={{ fontSize: 44, lineHeight: 1 }}>{icon}</span>
        <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <span>{label}</span>
          <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.6, letterSpacing: "0.02em" }}>{english}</span>
        </span>
        <span style={{
          fontSize: 11,
          fontWeight: 400,
          opacity: 0.5,
          marginTop: 2,
          letterSpacing: "0.01em",
        }}>
          {desc}
        </span>
      </button>
    </Link>
  );
}

export default function ExercisesPage() {
  return (
    <main style={{ background: "transparent", minHeight: "100vh", padding: "0 0 80px" }}>
      <HomeButton />
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "0 24px" }}>

        <div className="fade-up" style={{ padding: "80px 0 40px", textAlign: "center" }}>
          <div style={{ fontSize: 52, marginBottom: 12, lineHeight: 1 }}>🏋️</div>
          <h1 className="t-title" style={{ fontSize: 24, marginBottom: 8 }}>Exercícios</h1>
          <p className="t-body" style={{ color: "rgba(26,26,46,0.5)" }}>Escolhe uma categoria para começar</p>
        </div>

        <div
          className="fade-up fade-up-1"
          style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
        >
          {CATEGORIES.map(c => <CategoryCard key={c.href} {...c} />)}
        </div>

      </div>
    </main>
  );
}
