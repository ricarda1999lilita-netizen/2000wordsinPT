import Link from "next/link";
import unidades from "@/data/unidades.json";
import { getGroupsByUnit } from "@/data/content";
import HomeButton from "@/components/HomeButton";
import { UNIT_LABELS } from "@/data/unitLabels";

const bgCat: Record<string, string> = {
  "about-me":          "var(--blue)",
  "general-purpose":   "var(--green)",
  "movement-training": "var(--orange)",
  "body-parts":        "var(--yellow)",
  "daily-life":        "var(--blue)",
  "social":            "var(--green)",
  "cafes":             "var(--yellow)",
  "dating":            "var(--orange)",
  "running":           "var(--orange)",
  "yoga":              "var(--green)",
  "health":            "var(--blue)",
  "work":              "var(--yellow)",
  "travel":            "var(--blue)",
};

export default function PaginaLicoes() {
  return (
    <main style={{ background: "transparent", minHeight: "100vh", padding: "0 0 80px" }}>
      <HomeButton />
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 24px" }}>

        <div className="fade-up" style={{ padding: "48px 0 32px" }}>
          <Link href="/" style={{ textDecoration: "none", color: "rgba(26,26,46,0.4)", display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 24 }}>
            <span style={{ fontSize: 18 }}>←</span>
            <span className="t-label">Início</span>
          </Link>
          <h1 className="t-title" style={{ fontSize: 22, marginBottom: 4 }}>As tuas unidades</h1>
          <p className="t-body" style={{ color: "rgba(26,26,46,0.5)" }}>Escolhe um tema para começar 🇵🇹</p>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {unidades.map((u, i) => {
            const grupos = getGroupsByUnit(u.slug);
            const totalFrases = grupos.reduce((sum, g) => sum + g.phrases.length, 0);
            const temConteudo = grupos.length > 0;

            return (
              <Link key={u.slug} href={`/licoes/${u.slug}`} style={{ textDecoration: "none" }}>
                <div
                  className={`card fade-up fade-up-${Math.min(i + 1, 4)}`}
                  style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer", opacity: temConteudo ? 1 : 0.5 }}
                >
                  <div style={{
                    width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                    background: bgCat[u.slug] || "var(--blue)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 26,
                  }}>
                    {u.icon}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <div>
                        <p className="t-label" style={{ fontSize: 16, marginBottom: 1 }}>{u.titulo}</p>
                        <p style={{ fontSize: 11, color: "rgba(26,26,46,0.38)", fontWeight: 400, letterSpacing: "0.01em" }}>
                          {UNIT_LABELS[u.slug] ?? ""}
                        </p>
                      </div>
                      {!temConteudo && (
                        <span className="t-caps" style={{ fontSize: 9, background: "rgba(26,26,46,0.08)", padding: "2px 6px", borderRadius: 99 }}>
                          em breve
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: 13, color: "rgba(26,26,46,0.5)", lineHeight: 1.4, marginTop: 2 }}>{u.descricao}</p>
                  </div>

                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    {temConteudo ? (
                      <>
                        <p className="t-title" style={{ fontSize: 20 }}>{totalFrases}</p>
                        <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)" }}>frases</p>
                      </>
                    ) : (
                      <span style={{ fontSize: 20 }}>🔒</span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </main>
  );
}
