"use client";

import Link from "next/link";

export default function HomePage() {
  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "32px 16px 48px",
        background:
          "linear-gradient(135deg, #b7d58f 0%, #f3e4b3 28%, #f4c7b6 58%, #ef6b61 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35), transparent 30%), radial-gradient(circle at 75% 70%, rgba(255,255,255,0.18), transparent 28%)",
          pointerEvents: "none",
        }}
      />

      <button
        onClick={handleLogout}
        style={{
          position: "fixed",
          top: 18,
          right: 18,
          padding: "10px 16px",
          borderRadius: 999,
          border: "none",
          cursor: "pointer",
          background: "#ef4444",
          color: "white",
          fontWeight: 700,
          zIndex: 20,
          boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
        }}
      >
        Logout
      </button>

      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ fontSize: 34, marginBottom: 10 }}>🇵🇹</div>

        <h1
          style={{
            margin: 0,
            fontSize: 48,
            lineHeight: 1.08,
            color: "#22304a",
            fontWeight: 800,
          }}
        >
          2000 Words Journey
        </h1>

        <p
          style={{
            marginTop: 10,
            marginBottom: 28,
            color: "rgba(34,48,74,0.78)",
            fontSize: 20,
          }}
        >
          Aprende português de Portugal ao teu ritmo
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 18,
            maxWidth: 520,
            margin: "0 auto 26px",
          }}
        >
          {[
            { icon: "📚", value: "25", label: "GRUPOS" },
            { icon: "📝", value: "627", label: "FRASES" },
            { icon: "⚡", value: "13", label: "TEMAS" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: "rgba(255,255,255,0.86)",
                borderRadius: 24,
                padding: "18px 12px",
                boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 10 }}>{item.icon}</div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#22304a",
                  lineHeight: 1,
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 14,
                  letterSpacing: 1.1,
                  color: "rgba(34,48,74,0.7)",
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <Link href="/vocabulary" style={{ textDecoration: "none" }}>
          <div
            style={{
              maxWidth: 560,
              margin: "0 auto 26px",
              background: "#243b7c",
              color: "white",
              borderRadius: 22,
              padding: "22px 20px",
              boxShadow: "0 14px 28px rgba(36,59,124,0.28)",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 27, fontWeight: 800 }}>
              Começar a aprender →
            </div>
            <div style={{ marginTop: 8, opacity: 0.88, fontSize: 15 }}>
              Start learning →
            </div>
          </div>
        </Link>

        <div
          style={{
            display: "grid",
            gap: 18,
            justifyItems: "center",
            marginBottom: 24,
          }}
        >
          <Link href="/exercises" style={{ textDecoration: "none" }}>
            <div
              style={{
                minWidth: 220,
                background: "#ece44f",
                color: "#22304a",
                borderRadius: 999,
                padding: "22px 26px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                cursor: "pointer",
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 6 }}>📝</div>
              <div style={{ fontSize: 28, fontWeight: 800 }}>Exercícios</div>
              <div style={{ marginTop: 4, fontSize: 15, opacity: 0.75 }}>
                Exercises
              </div>
            </div>
          </Link>

          <div style={{ color: "rgba(34,48,74,0.48)", fontSize: 15 }}>
            e personalizar
          </div>

          <div
            style={{
              display: "grid",
              gap: 16,
              width: "100%",
              maxWidth: 560,
            }}
          >
            <Link href="/vocabulary" style={{ textDecoration: "none" }}>
              <div
                style={{
                  background: "white",
                  color: "#22304a",
                  borderRadius: 999,
                  padding: "18px 24px",
                  boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 4 }}>📚</div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>Vocabulary</div>
                <div style={{ marginTop: 4, fontSize: 14, opacity: 0.72 }}>
                  Vocabulário
                </div>
              </div>
            </Link>

            <Link href="/gramatica" style={{ textDecoration: "none" }}>
              <div
                style={{
                  background: "white",
                  color: "#22304a",
                  borderRadius: 999,
                  padding: "18px 24px",
                  boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 4 }}>✍️</div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>Gramática</div>
                <div style={{ marginTop: 4, fontSize: 14, opacity: 0.72 }}>
                  Grammar
                </div>
              </div>
            </Link>

            <Link href="/travel-through-history" style={{ textDecoration: "none" }}>
              <div
                style={{
                  background: "#1f4f9d",
                  color: "white",
                  borderRadius: 999,
                  padding: "24px 28px",
                  boxShadow: "0 16px 28px rgba(31,79,157,0.28)",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 6 }}>🗺️</div>
                <div style={{ fontSize: 30, fontWeight: 800 }}>
                  Travel Through History
                </div>
                <div style={{ marginTop: 6, fontSize: 16, opacity: 0.85 }}>
                  Viajar através da história
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}