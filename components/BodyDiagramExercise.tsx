"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import HomeButton from "@/components/HomeButton";
import { HOTSPOTS, Hotspot } from "@/data/bodyPartsHotspots";

type Mode = "explore" | "quiz";

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function ModeTab({
  active, onClick, children,
}: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, padding: "10px 0", borderRadius: 12, border: "none",
      fontSize: 14, fontWeight: 500, cursor: "pointer",
      background: active ? "#0E4A67" : "#f2f2f4",
      color: active ? "#fff" : "rgba(26,26,46,0.55)",
      transition: "background 0.2s ease, color 0.2s ease",
    }}>
      {children}
    </button>
  );
}

// Decide whether to show the label above or below the hotspot
// based on its y position (avoid going off the top of the image)
function labelOffsetY(y: number): string {
  return y < 15 ? "calc(100% + 10px)" : "auto";
}
function labelOffsetYTop(y: number): string {
  return y < 15 ? "auto" : "auto";
}
function labelTransform(y: number): string {
  return y < 15 ? "translate(-50%, 0)" : "translate(-50%, -115%)";
}

export default function BodyDiagramExercise() {
  const [mode, setMode]               = useState<Mode>("explore");
  const [selected, setSelected]       = useState<Hotspot | null>(null);
  const [quizQueue, setQuizQueue]     = useState<Hotspot[]>(() => shuffle(HOTSPOTS));
  const [quizIdx, setQuizIdx]         = useState(0);
  const [quizResult, setQuizResult]   = useState<"correct" | "wrong" | null>(null);
  const [wrongId, setWrongId]         = useState<string | null>(null);
  const [score, setScore]             = useState({ correct: 0, total: 0 });

  const quizTarget = quizQueue[quizIdx % quizQueue.length];

  const switchMode = useCallback((m: Mode) => {
    setMode(m);
    setSelected(null);
    setQuizResult(null);
    setWrongId(null);
    if (m === "quiz") {
      setQuizQueue(shuffle(HOTSPOTS));
      setQuizIdx(0);
      setScore({ correct: 0, total: 0 });
    }
  }, []);

  function handleHotspotClick(h: Hotspot) {
    if (mode === "explore") {
      setSelected(s => s?.id === h.id ? null : h);
      return;
    }
    // quiz mode — block clicks during feedback
    if (quizResult === "correct") return;

    if (h.id === quizTarget.id) {
      setQuizResult("correct");
      setWrongId(null);
      setScore(s => ({ correct: s.correct + 1, total: s.total + 1 }));
    } else {
      setWrongId(h.id);
      setQuizResult("wrong");
      setScore(s => ({ ...s, total: s.total + 1 }));
      setTimeout(() => {
        setQuizResult(null);
        setWrongId(null);
      }, 900);
    }
  }

  function nextQuestion() {
    setQuizResult(null);
    setWrongId(null);
    const next = quizIdx + 1;
    if (next >= quizQueue.length) {
      setQuizQueue(shuffle(HOTSPOTS));
      setQuizIdx(0);
      setScore({ correct: 0, total: 0 });
    } else {
      setQuizIdx(next);
    }
  }

  function hotspotBg(h: Hotspot): string {
    if (mode === "quiz") {
      if (quizResult === "correct" && h.id === quizTarget.id) return "#6bcb94";
      if (h.id === wrongId) return "#f4a0a0";
      if (h.id === quizTarget.id) return "#FFD84D"; // highlight target
    }
    if (mode === "explore" && selected?.id === h.id) return "#FFD84D";
    return "rgba(14, 74, 103, 0.72)";
  }

  function hotspotBorder(h: Hotspot): string {
    if (mode === "quiz" && h.id === quizTarget.id) return "2.5px solid #0E4A67";
    if (mode === "explore" && selected?.id === h.id) return "2.5px solid #0E4A67";
    return "2.5px solid rgba(255,255,255,0.9)";
  }

  const isQuizDone = mode === "quiz" && score.total === HOTSPOTS.length && quizResult === "correct";

  return (
    <main style={{ background: "transparent", minHeight: "100vh", paddingBottom: 80 }}>
      <HomeButton />

      <div style={{ maxWidth: 480, margin: "0 auto", padding: "0 20px" }}>

        {/* Header */}
        <div className="fade-up" style={{ paddingTop: 64, paddingBottom: 20 }}>
          <Link
            href="/exercises"
            style={{
              textDecoration: "none", color: "rgba(26,26,46,0.4)",
              display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 18 }}>←</span>
            <span className="t-label">Exercícios</span>
          </Link>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🧍</div>
            <h1 className="t-title" style={{ fontSize: 22, marginBottom: 4 }}>Partes do Corpo</h1>
            <p style={{ fontSize: 14, color: "rgba(26,26,46,0.5)" }}>
              {mode === "explore"
                ? "Clica num ponto para ver o nome"
                : "Clica no sítio certo no corpo"}
            </p>
          </div>
        </div>

        {/* Mode tabs */}
        <div className="fade-up fade-up-1" style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <ModeTab active={mode === "explore"} onClick={() => switchMode("explore")}>
            🔍 Explorar
          </ModeTab>
          <ModeTab active={mode === "quiz"} onClick={() => switchMode("quiz")}>
            🎯 Quiz
          </ModeTab>
        </div>

        {/* Quiz prompt card */}
        {mode === "quiz" && !isQuizDone && (
          <div
            className="fade-up"
            style={{
              background: "#FFD84D", borderRadius: 16, padding: "16px 20px",
              textAlign: "center", marginBottom: 16,
              boxShadow: "0 4px 20px rgba(255,216,77,0.4)",
            }}
          >
            <p style={{ fontSize: 13, fontWeight: 500, color: "rgba(14,74,103,0.7)", marginBottom: 6 }}>
              Onde é...? / Where is...?
            </p>
            <p style={{ fontSize: 22, fontWeight: 700, color: "#0E4A67", marginBottom: 2 }}>
              {quizTarget.portuguese}
            </p>
            <p style={{ fontSize: 14, color: "rgba(14,74,103,0.65)" }}>
              {quizTarget.english}
            </p>
          </div>
        )}

        {/* Score bar */}
        {mode === "quiz" && score.total > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 13, color: "rgba(26,26,46,0.5)" }}>
            <span>✅ {score.correct} corretas</span>
            <span>❓ {score.total} tentativas</span>
            <span>📍 {quizIdx + 1} / {HOTSPOTS.length}</span>
          </div>
        )}

        {/* Body image with hotspot overlay */}
        <div
          className="fade-up fade-up-1"
          style={{
            position: "relative",
            display: "block",
            width: "100%",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            background: "#f5f0eb",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/body-front-male.png"
            alt="Anatomia do corpo humano — frente"
            style={{ width: "100%", display: "block" }}
          />

          {/* Hotspot dots */}
          {HOTSPOTS.map(h => (
            <button
              key={h.id}
              className="hotspot-dot"
              onClick={() => handleHotspotClick(h)}
              title={`${h.portuguese} / ${h.english}`}
              aria-label={h.portuguese}
              style={{
                left: `${h.x}%`,
                top: `${h.y}%`,
                width: 18,
                height: 18,
                background: hotspotBg(h),
                border: hotspotBorder(h),
              }}
            />
          ))}

          {/* Floating label (explore mode) */}
          {mode === "explore" && selected && (
            <div
              style={{
                position: "absolute",
                left: `${selected.x}%`,
                top: `${selected.y}%`,
                transform: labelTransform(selected.y),
                background: "white",
                borderRadius: 10,
                padding: "8px 14px",
                boxShadow: "0 4px 18px rgba(0,0,0,0.18)",
                textAlign: "center",
                whiteSpace: "nowrap",
                zIndex: 20,
                pointerEvents: "none",
                border: "0.5px solid rgba(26,26,46,0.1)",
              }}
            >
              <p style={{ fontSize: 16, fontWeight: 700, color: "#0E4A67", marginBottom: 2 }}>
                {selected.portuguese}
              </p>
              <p style={{ fontSize: 12, color: "rgba(26,26,46,0.55)" }}>
                {selected.english}
              </p>
            </div>
          )}

          {/* Quiz correct flash overlay */}
          {mode === "quiz" && quizResult === "correct" && (
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(108,203,148,0.12)",
              pointerEvents: "none",
              transition: "opacity 0.3s ease",
            }} />
          )}
          {mode === "quiz" && quizResult === "wrong" && (
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(244,160,160,0.12)",
              pointerEvents: "none",
            }} />
          )}
        </div>

        {/* Quiz feedback panels */}
        {mode === "quiz" && quizResult === "correct" && !isQuizDone && (
          <div
            className="card fade-up"
            style={{
              marginTop: 16, textAlign: "center",
              background: "var(--green)", border: "0.5px solid #6bcb94",
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: 12 }}>
              ✅ Correto! — <strong>{quizTarget.portuguese}</strong>
            </p>
            <button className="btn-primary" onClick={nextQuestion} style={{ minWidth: 140 }}>
              Próxima →
            </button>
          </div>
        )}

        {mode === "quiz" && quizResult === "wrong" && (
          <div
            className="card fade-up"
            style={{
              marginTop: 16, textAlign: "center",
              background: "#FFE4E4", border: "0.5px solid #f4a0a0",
            }}
          >
            <p style={{ fontWeight: 600, color: "#c0392b" }}>
              ❌ Tenta outra vez!
            </p>
          </div>
        )}

        {/* Quiz complete screen */}
        {isQuizDone && (
          <div className="card fade-up" style={{ marginTop: 16, textAlign: "center" }}>
            <p style={{ fontSize: 48, marginBottom: 12 }}>🏆</p>
            <p className="t-title" style={{ marginBottom: 6 }}>Sessão completa!</p>
            <p style={{ fontSize: 14, color: "rgba(26,26,46,0.5)", marginBottom: 20 }}>
              {score.correct} corretas de {score.total} tentativas
            </p>
            <button className="btn-primary" onClick={() => switchMode("quiz")} style={{ width: "100%" }}>
              Recomeçar
            </button>
          </div>
        )}

        {/* Explore legend */}
        {mode === "explore" && (
          <p style={{
            textAlign: "center", fontSize: 12,
            color: "rgba(26,26,46,0.38)", marginTop: 14,
          }}>
            {HOTSPOTS.length} partes do corpo · clica para revelar
          </p>
        )}

      </div>
    </main>
  );
}
