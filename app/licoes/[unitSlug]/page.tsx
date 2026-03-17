import Link from "next/link";
import { notFound } from "next/navigation";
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

export default async function PaginaUnidade({ params }: { params: Promise<{ unitSlug: string }> }) {
  const { unitSlug } = await params;
  const unidade = unidades.find((u) => u.slug === unitSlug);
  if (!unidade) notFound();

  const grupos = getGroupsByUnit(unitSlug);
  const bg = bgCat[unitSlug] || "var(--blue)";

  return (
    <main style={{ background: "transparent", minHeight: "100vh", padding: "0 0 80px" }}>
      <HomeButton />
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div className="fade-up" style={{ padding: "48px 0 32px" }}>
          <Link href="/licoes" style={{ textDecoration: "none", color: "rgba(26,26,46,0.4)", display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 24 }}>
            <span style={{ fontSize: 18 }}>←</span>
            <span className="t-label">Unidades</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14, flexShrink: 0,
              background: bg,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28,
            }}>
              {unidade.icon}
            </div>
            <div>
              <h1 className="t-title" style={{ fontSize: 22, marginBottom: 1 }}>{unidade.titulo}</h1>
              <p style={{ fontSize: 12, color: "rgba(26,26,46,0.38)", marginBottom: 4, fontWeight: 400 }}>
                {UNIT_LABELS[unitSlug] ?? ""}
              </p>
              <p className="t-body" style={{ color: "rgba(26,26,46,0.5)", fontSize: 14 }}>{unidade.descricao}</p>
            </div>
          </div>
        </div>

        {grupos.length === 0 ? (
          <div className="card" style={{ textAlign: "center", color: "rgba(26,26,46,0.4)" }}>
            <p style={{ fontSize: 32, marginBottom: 12 }}>🚧</p>
            <p className="t-label">Em breve</p>
            <p style={{ fontSize: 14, marginTop: 4 }}>Esta unidade ainda não tem conteúdo.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {grupos.map((grupo, i) => (
              <Link key={grupo.id} href={`/licoes/${unitSlug}/${grupo.id}`} style={{ textDecoration: "none" }}>
                <div
                  className={`card fade-up fade-up-${Math.min(i + 1, 4)}`}
                  style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                    background: bg,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span className="t-label" style={{ fontSize: 16 }}>{i + 1}</span>
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="t-label" style={{ fontSize: 15, marginBottom: 2 }}>{grupo.title}</p>
                    <p style={{ fontSize: 13, color: "rgba(26,26,46,0.5)" }}>
                      {grupo.phrases.length} frases
                    </p>
                  </div>

                  <span style={{ fontSize: 18, color: "rgba(26,26,46,0.25)" }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
