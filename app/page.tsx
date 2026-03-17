import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 760,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 42, marginBottom: 8 }}>🇵🇹</div>

        <h1
          style={{
            fontSize: 52,
            lineHeight: 1.1,
            margin: 0,
            color: "#24304A",
            fontWeight: 700,
          }}
        >
          2000 Words Journey
        </h1>

        <p
          style={{
            marginTop: 14,
            marginBottom: 36,
            fontSize: 24,
            color: "rgba(36,48,74,0.75)",
          }}
        >
          Aprende português de Portugal ao teu ritmo
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 18,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: "28px 20px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>📚</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#24304A" }}>25</div>
            <div style={{ fontSize: 16, color: "rgba(36,48,74,0.7)", letterSpacing: 1 }}>
              GRUPOS
            </div>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: "28px 20px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>📝</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#24304A" }}>627</div>
            <div style={{ fontSize: 16, color: "rgba(36,48,74,0.7)", letterSpacing: 1 }}>
              FRASES
            </div>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: "28px 20px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>⚡</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#24304A" }}>13</div>
            <div style={{ fontSize: 16, color: "rgba(36,48,74,0.7)", letterSpacing: 1 }}>
              TEMAS
            </div>
          </div>
        </div>

        <Link
          href="/licoes"
          style={{
            display: "block",
            width: "100%",
            background: "#273566",
            color: "white",
            textDecoration: "none",
            borderRadius: 24,
            padding: "26px 24px",
            fontSize: 22,
            fontWeight: 700,
            boxShadow: "0 12px 28px rgba(39,53,102,0.25)",
            marginBottom: 28,
          }}
        >
          <div>Começar a aprender →</div>
          <div style={{ fontSize: 16, opacity: 0.85, marginTop: 6 }}>Start learning →</div>
        </Link>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 18,
            flexWrap: "wrap",
            marginBottom: 30,
          }}
        >
          <Link
            href="/exercises"
            style={{
              minWidth: 180,
              background: "#F2E54D",
              color: "#24304A",
              textDecoration: "none",
              borderRadius: 999,
              padding: "28px 26px",
              boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            <div>Exercícios</div>
            <div style={{ fontSize: 14, fontWeight: 400, marginTop: 6 }}>Exercises</div>
          </Link>

          <Link
            href="/gramatica"
            style={{
              minWidth: 180,
              background: "white",
              color: "#24304A",
              textDecoration: "none",
              borderRadius: 999,
              padding: "28px 26px",
              boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            <div>Gramática</div>
            <div style={{ fontSize: 14, fontWeight: 400, marginTop: 6 }}>Grammar</div>
          </Link>
        </div>

        <p style={{ margin: "6px 0 18px", color: "rgba(36,48,74,0.5)" }}>e personalizar</p>

        <Link
          href="/travel-through-history"
          style={{
            display: "inline-block",
            minWidth: 360,
            background: "#0E4A9B",
            color: "#F7E45A",
            textDecoration: "none",
            borderRadius: 999,
            padding: "30px 40px",
            boxShadow: "0 12px 30px rgba(14,74,155,0.25)",
            fontWeight: 700,
            fontSize: 22,
          }}
        >
          <div>Travel Through History</div>
          <div style={{ fontSize: 16, color: "white", fontWeight: 400, marginTop: 8 }}>
            Viajar através da história
          </div>
        </Link>
        <Link
  href="/vocabulary"
  style={{
    display: "inline-block",
    minWidth: 360,
    background: "#F3E8FF",
    color: "#6B21A8",
    textDecoration: "none",
    borderRadius: 999,
    padding: "30px 40px",
    boxShadow: "0 12px 30px rgba(107,33,168,0.25)",
    fontWeight: 700,
    fontSize: 22,
  }}
>
  <div>Vocabulary</div>
  <div
    style={{
      fontSize: 16,
      color: "white",
      fontWeight: 400,
    }}
  >
    Vocabulário
  </div>
</Link>
      </div>
    </main>
  );
}

