"use client";

import { useState, use } from "react";
import Link from "next/link";
import { getGroupById } from "@/data/content";
import CartaoPalavra from "@/components/CartaoPalavra";
import Exercicio from "@/components/Exercicio";
import Confetti from "@/components/Confetti";
import HomeButton from "@/components/HomeButton";
import { generateExercises } from "@/lib/exercise-generator";
import { Exercicio as ExercicioType } from "@/types";

type Fase = "vocabulario" | "exercicios" | "resultado";

export default function PaginaLicao({ params }: { params: Promise<{ unitSlug: string; lessonId: string }> }) {
  const { unitSlug, lessonId } = use(params);
  const grupo = getGroupById(lessonId);

  const [fase, setFase] = useState<Fase>("vocabulario");
  const [exercicios] = useState<ExercicioType[]>(() =>
    grupo ? generateExercises(grupo.phrases) : []
  );
  const [exercicioAtual, setExercicioAtual] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [cartaoAtual, setCartaoAtual] = useState(0);

  if (!grupo) {
    return (
      <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <p className="t-title" style={{ marginBottom: 16 }}>😕 Lição não encontrada</p>
          <Link href="/licoes" style={{ textDecoration: "none" }}>
            <button className="btn-ghost">Voltar às unidades</button>
          </Link>
        </div>
      </main>
    );
  }

  const percentagem = exercicios.length > 0
    ? Math.round((acertos / exercicios.length) * 100)
    : 0;

  const handleResposta = (correto: boolean) => {
    if (correto) setAcertos((a) => a + 1);
    if (exercicioAtual + 1 < exercicios.length) {
      setExercicioAtual((e) => e + 1);
    } else {
      setFase("resultado");
    }
  };

  return (
    <main style={{ background: "transparent", minHeight: "100vh", padding: "0 0 80px" }}>
      <HomeButton />
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ padding: "32px 0 24px", display: "flex", alignItems: "center", gap: 12 }}>
          <Link href={`/licoes/${unitSlug}`} style={{ textDecoration: "none", color: "rgba(26,26,46,0.4)", display: "flex", alignItems: "center" }}>
            <span style={{ fontSize: 18 }}>←</span>
          </Link>
          <div style={{ flex: 1 }}>
            <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 2 }}>
              {fase === "vocabulario"
                ? `Frases · ${grupo.phrases.length} total`
                : fase === "exercicios"
                ? `Exercício ${exercicioAtual + 1} de ${exercicios.length}`
                : "Resultado"}
            </p>
            <p className="t-label" style={{ fontSize: 16 }}>{grupo.title}</p>
          </div>
        </div>

        {/* Progress bar */}
        {fase === "exercicios" && (
          <div style={{ height: 4, background: "rgba(26,26,46,0.08)", borderRadius: 99, marginBottom: 32, overflow: "hidden" }}>
            <div
              className="progress-bar"
              style={{
                height: "100%", borderRadius: 99,
                background: "var(--text)",
                width: `${(exercicioAtual / exercicios.length) * 100}%`,
              }}
            />
          </div>
        )}

        {/* ── FASE: Vocabulário ── */}
        {fase === "vocabulario" && (
          <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)" }}>
                {cartaoAtual + 1} / {grupo.phrases.length}
              </p>
              <p style={{ fontSize: 13, color: "rgba(26,26,46,0.4)" }}>Toca para ver a tradução</p>
            </div>

            <CartaoPalavra frase={grupo.phrases[cartaoAtual]} />

            <div style={{ display: "flex", gap: 10 }}>
              <button
                className="btn-ghost"
                onClick={() => setCartaoAtual((c) => Math.max(0, c - 1))}
                disabled={cartaoAtual === 0}
                style={{ flex: 1, opacity: cartaoAtual === 0 ? 0.3 : 1 }}
              >
                ← Anterior
              </button>
              {cartaoAtual < grupo.phrases.length - 1 ? (
                <button
                  className="btn-primary"
                  onClick={() => setCartaoAtual((c) => c + 1)}
                  style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}
                >
                  <span>Próxima →</span>
                  <span style={{ fontSize: 10, fontWeight: 400, opacity: 0.6 }}>Next →</span>
                </button>
              ) : (
                <button
                  className="btn-primary"
                  onClick={() => setFase("exercicios")}
                  style={{ flex: 1, background: "#3a7d5e", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}
                >
                  <span>Começar exercícios</span>
                  <span style={{ fontSize: 10, fontWeight: 400, opacity: 0.6 }}>Start exercises</span>
                </button>
              )}
            </div>

            {/* Phrase list */}
            <div className="card" style={{ padding: "8px 0" }}>
              {grupo.phrases.map((f, i) => (
                <div
                  key={f.id}
                  onClick={() => setCartaoAtual(i)}
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    gap: 12, padding: "10px 20px", cursor: "pointer", borderRadius: 10,
                    background: i === cartaoAtual ? "var(--blue)" : "transparent",
                    transition: "background 0.15s",
                  }}
                >
                  <span className="t-label" style={{ fontSize: 14, flex: 1 }}>{f.portuguese}</span>
                  <span style={{ fontSize: 13, color: "rgba(26,26,46,0.45)", flex: 1, textAlign: "right" }}>{f.english}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── FASE: Exercícios ── */}
        {fase === "exercicios" && exercicios[exercicioAtual] && (
          <Exercicio
            key={exercicios[exercicioAtual].id}
            exercicio={exercicios[exercicioAtual]}
            onResposta={handleResposta}
          />
        )}

        {/* ── FASE: Resultado ── */}
        {fase === "resultado" && (
          <>
            <Confetti active={percentagem >= 70} />
            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 24, textAlign: "center" }}>
              <div style={{ fontSize: 72, lineHeight: 1, marginTop: 16 }}>
                {percentagem >= 80 ? "🏆" : percentagem >= 50 ? "👍" : "💪"}
              </div>

              <div>
                <h2 className="t-title" style={{ fontSize: 24, marginBottom: 6 }}>Sessão completa!</h2>
                <p style={{ color: "rgba(26,26,46,0.5)", fontSize: 14 }}>{grupo.title}</p>
              </div>

              <div className="card" style={{ textAlign: "left" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ color: "rgba(26,26,46,0.55)", fontSize: 14 }}>Respostas corretas</span>
                  <span className="t-label" style={{ color: "#3a7d5e" }}>{acertos}/{exercicios.length}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                  <span style={{ color: "rgba(26,26,46,0.55)", fontSize: 14 }}>Pontuação</span>
                  <span className="t-label">{percentagem}%</span>
                </div>
                <div style={{ height: 8, background: "rgba(26,26,46,0.08)", borderRadius: 99, overflow: "hidden" }}>
                  <div
                    className="progress-bar"
                    style={{
                      height: "100%", borderRadius: 99,
                      width: `${percentagem}%`,
                      background: percentagem >= 80 ? "#6bcb94" : percentagem >= 50 ? "#f5c842" : "#f4a0a0",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  className="btn-ghost"
                  style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}
                  onClick={() => {
                    setFase("vocabulario");
                    setExercicioAtual(0);
                    setAcertos(0);
                    setCartaoAtual(0);
                  }}
                >
                  <span>Repetir</span>
                  <span style={{ fontSize: 10, fontWeight: 400, opacity: 0.55 }}>Try again</span>
                </button>
                <Link href={`/licoes/${unitSlug}`} style={{ flex: 1, textDecoration: "none" }}>
                  <button className="btn-primary" style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                    <span>Próximo grupo →</span>
                    <span style={{ fontSize: 10, fontWeight: 400, opacity: 0.6 }}>Next group →</span>
                  </button>
                </Link>
              </div>
            </div>
          </>
        )}

      </div>
    </main>
  );
}
