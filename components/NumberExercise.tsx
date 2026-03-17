"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import HomeButton from "@/components/HomeButton";
import { ALL_NUMBERS, NumberEntry } from "@/data/numbers";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickSession(all: NumberEntry[]): NumberEntry[] {
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 20);
}

function getDistractors(
  session: NumberEntry[],
  correctNumeral: string,
  count: number
): NumberEntry[] {
  const pool = session.filter((e) => e.numeral !== correctNumeral);
  return shuffleArray(pool).slice(0, count);
}

function buildMatchBatch(
  session: NumberEntry[],
  batchIndex: number
): { left: NumberEntry[]; right: string[] } {
  const start = batchIndex * 5;
  const batch = session.slice(start, start + 5);
  const left = shuffleArray(batch);
  const right = shuffleArray(batch.map((e) => e.portuguese));
  return { left, right };
}

export default function NumberExercise() {
  const [session, setSession] = useState<NumberEntry[]>(() => pickSession(ALL_NUMBERS));
  const [mode, setMode] = useState<"explore" | "identify" | "match">("explore");

  // Explore state
  const [flipped, setFlipped] = useState<Set<string>>(new Set());

  // Identify state
  const [identifyIndex, setIdentifyIndex] = useState(0);
  const [identifyResult, setIdentifyResult] = useState<"correct" | "wrong" | null>(null);
  const [identifyScore, setIdentifyScore] = useState({ correct: 0, total: 0 });
  const [identifyDone, setIdentifyDone] = useState(false);
  const [identifyChoices, setIdentifyChoices] = useState<NumberEntry[]>([]);

  // Match state
  const [matchBatch, setMatchBatch] = useState(0);
  const [matchLeft, setMatchLeft] = useState<NumberEntry[]>([]);
  const [matchRight, setMatchRight] = useState<string[]>([]);
  const [matchSelectedLeft, setMatchSelectedLeft] = useState<string | null>(null);
  const [matchSelectedRight, setMatchSelectedRight] = useState<string | null>(null);
  const [matchDone, setMatchDone] = useState<Set<string>>(new Set());
  const [matchWrong, setMatchWrong] = useState<string | null>(null);
  const [matchBatchDone, setMatchBatchDone] = useState(false);
  const [matchAllDone, setMatchAllDone] = useState(false);

  const buildIdentifyChoices = useCallback(
    (index: number, currentSession: NumberEntry[]) => {
      if (index >= currentSession.length) return;
      const correct = currentSession[index];
      const distractors = getDistractors(currentSession, correct.numeral, 3);
      const choices = shuffleArray([correct, ...distractors]);
      setIdentifyChoices(choices);
    },
    []
  );

  // Initialize identify choices when mode changes or index changes
  useEffect(() => {
    if (mode === "identify") {
      buildIdentifyChoices(identifyIndex, session);
    }
  }, [mode, identifyIndex, session, buildIdentifyChoices]);

  // Initialize match batch when mode or batch changes
  useEffect(() => {
    if (mode === "match") {
      const { left, right } = buildMatchBatch(session, matchBatch);
      setMatchLeft(left);
      setMatchRight(right);
      setMatchDone(new Set());
      setMatchSelectedLeft(null);
      setMatchSelectedRight(null);
      setMatchWrong(null);
      setMatchBatchDone(false);
    }
  }, [mode, matchBatch, session]);

  const resetNewSession = () => {
    const newSession = pickSession(ALL_NUMBERS);
    setSession(newSession);
    setFlipped(new Set());
    setIdentifyIndex(0);
    setIdentifyResult(null);
    setIdentifyScore({ correct: 0, total: 0 });
    setIdentifyDone(false);
    setMatchBatch(0);
    setMatchDone(new Set());
    setMatchSelectedLeft(null);
    setMatchSelectedRight(null);
    setMatchWrong(null);
    setMatchBatchDone(false);
    setMatchAllDone(false);
  };

  const resetCurrentMode = () => {
    if (mode === "explore") {
      setFlipped(new Set());
    } else if (mode === "identify") {
      setIdentifyIndex(0);
      setIdentifyResult(null);
      setIdentifyScore({ correct: 0, total: 0 });
      setIdentifyDone(false);
    } else if (mode === "match") {
      setMatchBatch(0);
      setMatchDone(new Set());
      setMatchSelectedLeft(null);
      setMatchSelectedRight(null);
      setMatchWrong(null);
      setMatchBatchDone(false);
      setMatchAllDone(false);
    }
  };

  const handleModeChange = (newMode: "explore" | "identify" | "match") => {
    setMode(newMode);
    // Reset mode-specific state
    setFlipped(new Set());
    setIdentifyIndex(0);
    setIdentifyResult(null);
    setIdentifyScore({ correct: 0, total: 0 });
    setIdentifyDone(false);
    setMatchBatch(0);
    setMatchDone(new Set());
    setMatchSelectedLeft(null);
    setMatchSelectedRight(null);
    setMatchWrong(null);
    setMatchBatchDone(false);
    setMatchAllDone(false);
  };

  // --- Explore handlers ---
  const toggleFlip = (numeral: string) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(numeral)) next.delete(numeral);
      else next.add(numeral);
      return next;
    });
  };

  // --- Identify handlers ---
  const handleIdentifyChoice = (entry: NumberEntry) => {
    if (identifyResult !== null) return;
    const correct = session[identifyIndex];
    if (entry.numeral === correct.numeral) {
      setIdentifyResult("correct");
      setIdentifyScore((s) => ({ correct: s.correct + 1, total: s.total + 1 }));
      setTimeout(() => {
        const next = identifyIndex + 1;
        if (next >= session.length) {
          setIdentifyDone(true);
        } else {
          setIdentifyIndex(next);
        }
        setIdentifyResult(null);
      }, 700);
    } else {
      setIdentifyResult("wrong");
      setIdentifyScore((s) => ({ ...s, total: s.total + 1 }));
      setTimeout(() => {
        setIdentifyResult(null);
      }, 700);
    }
  };

  // --- Match handlers ---
  const handleMatchLeft = (numeral: string) => {
    if (matchDone.has(numeral) || matchWrong !== null) return;
    setMatchSelectedLeft(numeral);
    // If a right is also selected, check pair
    if (matchSelectedRight !== null) {
      checkMatchPair(numeral, matchSelectedRight);
    }
  };

  const handleMatchRight = (pt: string) => {
    if (matchWrong !== null) return;
    // Check if already done
    const isDone = [...matchDone].some((numeral) => {
      const entry = session.find((e) => e.numeral === numeral);
      return entry?.portuguese === pt;
    });
    if (isDone) return;

    setMatchSelectedRight(pt);
    if (matchSelectedLeft !== null) {
      checkMatchPair(matchSelectedLeft, pt);
    }
  };

  const checkMatchPair = (numeral: string, pt: string) => {
    const entry = session.find((e) => e.numeral === numeral);
    if (entry && entry.portuguese === pt) {
      // Correct
      const next = new Set(matchDone);
      next.add(numeral);
      setMatchDone(next);
      setMatchSelectedLeft(null);
      setMatchSelectedRight(null);
      setMatchWrong(null);
      // Check if batch is done
      if (next.size === matchLeft.length) {
        setMatchBatchDone(true);
        if ((matchBatch + 1) * 5 >= session.length) {
          setMatchAllDone(true);
        }
      }
    } else {
      // Wrong
      setMatchWrong(numeral);
      setTimeout(() => {
        setMatchSelectedLeft(null);
        setMatchSelectedRight(null);
        setMatchWrong(null);
      }, 700);
    }
  };

  const nextMatchBatch = () => {
    setMatchBatch((b) => b + 1);
    setMatchBatchDone(false);
  };

  // --- Render helpers ---
  const modeLabels: Record<"explore" | "identify" | "match", string> = {
    explore: "Explorar",
    identify: "Identificar",
    match: "Combinar",
  };

  const currentQuestion = mode === "identify" ? session[identifyIndex] : null;

  return (
    <main style={{ background: "transparent", minHeight: "100vh", paddingBottom: 80 }}>
      <HomeButton />

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 16px" }}>
        {/* Header */}
        <div className="fade-up" style={{ padding: "48px 0 20px" }}>
          <Link
            href="/exercises"
            style={{
              textDecoration: "none",
              color: "rgba(26,26,46,0.4)",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 18 }}>←</span>
            <span className="t-label">Exercícios</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12, flexShrink: 0,
              background: "var(--yellow)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
            }}>
              🔢
            </div>
            <div>
              <h1 className="t-title" style={{ fontSize: 20, marginBottom: 2 }}>Exercícios Numéricos</h1>
              <p style={{ fontSize: 13, color: "rgba(26,26,46,0.5)" }}>Números em português</p>
            </div>
          </div>
        </div>

        {/* Mode tabs */}
        <div
          className="fade-up fade-up-1"
          style={{
            display: "flex", gap: 6, marginBottom: 20,
            background: "#f2f2f4", borderRadius: 12, padding: 4,
          }}
        >
          {(["explore", "identify", "match"] as const).map((m) => (
            <button
              key={m}
              onClick={() => handleModeChange(m)}
              style={{
                flex: 1,
                padding: "8px 4px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 13,
                fontFamily: "inherit",
                transition: "all 0.2s",
                background: mode === m ? "#0E4A67" : "transparent",
                color: mode === m ? "#fff" : "rgba(26,26,46,0.55)",
              }}
            >
              {modeLabels[m]}
            </button>
          ))}
        </div>

        {/* Action row */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <button
            className="btn-ghost"
            style={{ fontSize: 13, padding: "8px 16px" }}
            onClick={resetCurrentMode}
          >
            Tentar novamente
          </button>
          <button
            className="btn-ghost"
            style={{ fontSize: 13, padding: "8px 16px" }}
            onClick={resetNewSession}
          >
            Novo conjunto
          </button>
        </div>

        {/* ============ EXPLORE MODE ============ */}
        {mode === "explore" && (
          <div
            className="fade-up fade-up-2"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: 10,
              marginBottom: 24,
            }}
          >
            {session.map((entry) => {
              const isFlipped = flipped.has(entry.numeral);
              return (
                <div
                  key={entry.numeral}
                  onClick={() => toggleFlip(entry.numeral)}
                  style={{
                    background: isFlipped ? "#0E4A67" : "#fff",
                    borderRadius: 16,
                    padding: "16px 12px",
                    border: "0.5px solid var(--border)",
                    minHeight: 110,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    boxShadow: isFlipped
                      ? "0 4px 16px rgba(14,74,103,0.18)"
                      : "0 1px 4px rgba(0,0,0,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = isFlipped
                      ? "0 6px 20px rgba(14,74,103,0.22)"
                      : "0 4px 12px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = isFlipped
                      ? "0 4px 16px rgba(14,74,103,0.18)"
                      : "0 1px 4px rgba(0,0,0,0.06)";
                  }}
                >
                  {isFlipped ? (
                    <>
                      <p style={{
                        fontSize: 12, fontWeight: 500, color: "#ffffff",
                        lineHeight: 1.4, textAlign: "center", marginBottom: 4,
                      }}>
                        {entry.portuguese}
                      </p>
                      <p style={{
                        fontSize: 11, color: "rgba(255,255,255,0.65)",
                        textAlign: "center", marginBottom: 6,
                      }}>
                        {entry.english}
                      </p>
                      <p style={{ fontSize: 22, fontWeight: 700, color: "#ffffff" }}>
                        {entry.numeral}
                      </p>
                    </>
                  ) : (
                    <p style={{ fontSize: 28, fontWeight: 700, color: "#0E4A67", textAlign: "center" }}>
                      {entry.numeral}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ============ IDENTIFY MODE ============ */}
        {mode === "identify" && (
          <div className="fade-up fade-up-2">
            {identifyDone ? (
              // Results screen
              <div className="card" style={{ textAlign: "center", padding: "32px 24px", marginBottom: 16 }}>
                <p style={{ fontSize: 44, marginBottom: 12 }}>🎉</p>
                <p className="t-title" style={{ fontSize: 22, marginBottom: 6 }}>
                  {identifyScore.correct} / {identifyScore.total}
                </p>
                <p style={{ fontSize: 14, color: "rgba(26,26,46,0.55)", marginBottom: 24, lineHeight: 1.6 }}>
                  {identifyScore.correct === session.length
                    ? "Perfeito! Todos corretos!"
                    : identifyScore.correct >= session.length * 0.7
                      ? "Muito bem! Continua a praticar."
                      : "Continua a praticar, vai melhorar!"}
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-ghost" style={{ flex: 1 }} onClick={resetCurrentMode}>
                    Tentar novamente
                  </button>
                  <button className="btn-ghost" style={{ flex: 1 }} onClick={resetNewSession}>
                    Novo conjunto
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Progress bar */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between",
                    fontSize: 13, color: "rgba(26,26,46,0.5)", marginBottom: 6,
                  }}>
                    <span>{identifyIndex + 1} / {session.length}</span>
                    <span>{identifyScore.correct} corretas</span>
                  </div>
                  <div style={{
                    height: 6, background: "#e8e4df", borderRadius: 3, overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${(identifyIndex / session.length) * 100}%`,
                      background: "#0E4A67",
                      borderRadius: 3,
                      transition: "width 0.4s ease",
                    }} />
                  </div>
                </div>

                {/* Prompt card */}
                {currentQuestion && (
                  <div
                    className="card"
                    style={{
                      marginBottom: 16,
                      padding: "20px 24px",
                      background: identifyResult === "correct"
                        ? "#D4F0E0"
                        : identifyResult === "wrong"
                          ? "#FFE4E4"
                          : "#FFF9EC",
                      border: `1.5px solid ${
                        identifyResult === "correct"
                          ? "#6bcb94"
                          : identifyResult === "wrong"
                            ? "#f4a0a0"
                            : "#FFD84D"
                      }`,
                      transition: "background 0.3s, border-color 0.3s",
                    }}
                  >
                    <p style={{ fontSize: 12, color: "rgba(26,26,46,0.45)", marginBottom: 8, fontWeight: 600 }}>
                      Qual é...?
                    </p>
                    <p style={{ fontSize: 20, fontWeight: 600, color: "#0E4A67", marginBottom: 4, lineHeight: 1.4 }}>
                      {currentQuestion.portuguese}
                    </p>
                    <p style={{ fontSize: 14, color: "rgba(26,26,46,0.55)" }}>
                      {currentQuestion.english}
                    </p>
                    {identifyResult === "correct" && (
                      <p style={{ marginTop: 8, color: "#2d8a55", fontWeight: 600, fontSize: 14 }}>✓ Correto!</p>
                    )}
                    {identifyResult === "wrong" && (
                      <p style={{ marginTop: 8, color: "#c0392b", fontWeight: 600, fontSize: 14 }}>✗ Tenta outra vez</p>
                    )}
                  </div>
                )}

                {/* Choice cards */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  marginBottom: 24,
                }}>
                  {identifyChoices.map((choice) => {
                    const isCorrect = currentQuestion && choice.numeral === currentQuestion.numeral;
                    const showCorrect = identifyResult === "correct" && isCorrect;
                    const showWrong = identifyResult === "wrong" && choice.numeral === identifyChoices.find(
                      (c) => c.numeral !== currentQuestion?.numeral && identifyResult === "wrong"
                    )?.numeral;

                    let borderColor = "var(--border)";
                    let bgColor = "#fff";
                    if (identifyResult === "correct" && isCorrect) {
                      borderColor = "#6bcb94";
                      bgColor = "#D4F0E0";
                    }

                    void showCorrect;
                    void showWrong;

                    return (
                      <div
                        key={choice.numeral}
                        onClick={() => handleIdentifyChoice(choice)}
                        style={{
                          background: bgColor,
                          border: `1.5px solid ${borderColor}`,
                          borderRadius: 16,
                          padding: "20px 12px",
                          minHeight: 80,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: identifyResult !== null ? "default" : "pointer",
                          transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          if (identifyResult === null) {
                            (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                            (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                          (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                        }}
                      >
                        <p style={{ fontSize: 26, fontWeight: 700, color: "#0E4A67", textAlign: "center" }}>
                          {choice.numeral}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* ============ MATCH MODE ============ */}
        {mode === "match" && (
          <div className="fade-up fade-up-2">
            {/* Batch progress */}
            <div style={{ marginBottom: 16 }}>
              <div style={{
                display: "flex", justifyContent: "space-between",
                fontSize: 13, color: "rgba(26,26,46,0.5)", marginBottom: 6,
              }}>
                <span>Grupo {matchBatch + 1} / 4</span>
                <span>{matchDone.size} / {matchLeft.length} pares</span>
              </div>
              <div style={{
                height: 6, background: "#e8e4df", borderRadius: 3, overflow: "hidden",
              }}>
                <div style={{
                  height: "100%",
                  width: `${matchLeft.length > 0 ? (matchDone.size / matchLeft.length) * 100 : 0}%`,
                  background: "#0E4A67",
                  borderRadius: 3,
                  transition: "width 0.4s ease",
                }} />
              </div>
            </div>

            {matchAllDone ? (
              <div className="card" style={{ textAlign: "center", padding: "32px 24px", marginBottom: 16 }}>
                <p style={{ fontSize: 44, marginBottom: 12 }}>🎉</p>
                <p className="t-title" style={{ fontSize: 22, marginBottom: 6 }}>Todos combinados!</p>
                <p style={{ fontSize: 14, color: "rgba(26,26,46,0.55)", marginBottom: 24 }}>
                  Excelente trabalho! Combinaste todos os 20 números.
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-ghost" style={{ flex: 1 }} onClick={resetCurrentMode}>
                    Tentar novamente
                  </button>
                  <button className="btn-ghost" style={{ flex: 1 }} onClick={resetNewSession}>
                    Novo conjunto
                  </button>
                </div>
              </div>
            ) : matchBatchDone ? (
              <div className="card" style={{ textAlign: "center", padding: "24px", marginBottom: 16 }}>
                <p style={{ fontSize: 32, marginBottom: 8 }}>✓</p>
                <p style={{ fontSize: 16, fontWeight: 600, color: "#0E4A67", marginBottom: 16 }}>
                  Grupo {matchBatch + 1} completo!
                </p>
                {(matchBatch + 1) < 4 && (
                  <button className="btn-primary" onClick={nextMatchBatch}>
                    Próximos 5 →
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
                {/* Left column: numerals */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {matchLeft.map((entry) => {
                    const isDone = matchDone.has(entry.numeral);
                    const isSelected = matchSelectedLeft === entry.numeral;
                    const isWrong = matchWrong === entry.numeral;

                    let bg = "#fff";
                    let border = "var(--border)";
                    if (isDone) { bg = "#D4F0E0"; border = "#6bcb94"; }
                    else if (isWrong) { bg = "#FFE4E4"; border = "#f4a0a0"; }
                    else if (isSelected) { bg = "#E8F4FD"; border = "#0E4A67"; }

                    return (
                      <div
                        key={entry.numeral}
                        onClick={() => !isDone && handleMatchLeft(entry.numeral)}
                        style={{
                          background: bg,
                          border: `1.5px solid ${border}`,
                          borderRadius: 12,
                          padding: "14px 10px",
                          textAlign: "center",
                          cursor: isDone ? "default" : "pointer",
                          transition: "all 0.2s",
                          minHeight: 56,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <p style={{
                          fontSize: 20,
                          fontWeight: 700,
                          color: isDone ? "#2d8a55" : isSelected ? "#0E4A67" : "#1a1a2e",
                        }}>
                          {entry.numeral}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Right column: PT texts */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {matchRight.map((pt, idx) => {
                    const matchedEntry = [...matchDone].find((numeral) => {
                      const e = session.find((en) => en.numeral === numeral);
                      return e?.portuguese === pt;
                    });
                    const isDone = matchedEntry !== undefined;
                    const isSelected = matchSelectedRight === pt;
                    const isWrong = matchWrong !== null &&
                      matchSelectedRight === pt &&
                      !isDone;

                    let bg = "#fff";
                    let border = "var(--border)";
                    if (isDone) { bg = "#D4F0E0"; border = "#6bcb94"; }
                    else if (isWrong) { bg = "#FFE4E4"; border = "#f4a0a0"; }
                    else if (isSelected) { bg = "#E8F4FD"; border = "#0E4A67"; }

                    void idx;

                    return (
                      <div
                        key={pt}
                        onClick={() => !isDone && handleMatchRight(pt)}
                        style={{
                          background: bg,
                          border: `1.5px solid ${border}`,
                          borderRadius: 12,
                          padding: "10px 8px",
                          textAlign: "center",
                          cursor: isDone ? "default" : "pointer",
                          transition: "all 0.2s",
                          minHeight: 56,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <p style={{
                          fontSize: 11,
                          fontWeight: 500,
                          color: isDone ? "#2d8a55" : isSelected ? "#0E4A67" : "#1a1a2e",
                          lineHeight: 1.4,
                        }}>
                          {pt}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
