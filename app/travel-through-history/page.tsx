"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { PORTUGAL_HISTORY, CATEGORIES, HistoryEvent } from "@/data/portugalHistory";

const CATEGORY_COLORS: Record<string, string> = {
  Kingdom:     "#C9A84C",
  Reconquista: "#8B4513",
  Exploration: "#1A6B8A",
  Empire:      "#4A2C8B",
  Battle:      "#8B1A1A",
  Diplomacy:   "#2C6B4A",
  Culture:     "#6B2C8B",
  Republic:    "#2C4A8B",
  Revolution:  "#D4380D",
  Dictatorship:"#4A4A4A",
  War:         "#7A3535",
  Union:       "#5A6B2C",
  Restoration: "#8B6B1A",
  Disaster:    "#8B4A1A",
  Borders:     "#2C6B6B",
  Europe:      "#003399",
  All:         "#FFD84D",
};

function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-GB";
  utt.rate = 0.88;
  window.speechSynthesis.speak(utt);
}

function speakPT(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "pt-PT";
  utt.rate = 0.85;
  window.speechSynthesis.speak(utt);
}

export default function TravelThroughHistoryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [quizOptions, setQuizOptions] = useState<HistoryEvent[]>([]);
  const [quizEvents, setQuizEvents] = useState<HistoryEvent[]>([]);

  const filtered = selectedCategory === "All"
    ? PORTUGAL_HISTORY
    : PORTUGAL_HISTORY.filter(e => e.category === selectedCategory);

  function startQuiz() {
    const pool = [...filtered].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuizEvents(pool);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswered(null);
    setQuizDone(false);
    setQuizMode(true);
    generateOptions(pool, 0);
  }

  function generateOptions(pool: HistoryEvent[], idx: number) {
    const correct = pool[idx];
    const others = PORTUGAL_HISTORY.filter(e => e.id !== correct.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const opts = [...others, correct].sort(() => Math.random() - 0.5);
    setQuizOptions(opts);
  }

  function handleQuizAnswer(event: HistoryEvent) {
    const correct = event.id === quizEvents[quizIndex].id;
    setQuizAnswered(correct);
    if (correct) setQuizScore(s => s + 1);
  }

  function nextQuestion() {
    const next = quizIndex + 1;
    if (next >= quizEvents.length) {
      setQuizDone(true);
    } else {
      setQuizIndex(next);
      setQuizAnswered(null);
      generateOptions(quizEvents, next);
    }
  }

  // ── Quiz mode ──────────────────────────────────────────────────────────────
  if (quizMode) {
    const current = quizEvents[quizIndex];

    return (
      <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "0 0 80px" }}>
        <div style={{ position: "fixed", inset: 0, background: "linear-gradient(160deg, rgba(10,6,30,0.88) 0%, rgba(14,30,60,0.84) 50%, rgba(30,8,18,0.86) 100%)", zIndex: 0, pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 540, padding: "32px 24px" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <button onClick={() => setQuizMode(false)} style={{ background: "transparent", border: "0.5px solid rgba(255,255,255,0.2)", borderRadius: 12, padding: "8px 16px", fontSize: 13, color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
              ← Exit Quiz
            </button>
            {!quizDone && (
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
                {quizIndex + 1} / {quizEvents.length}
              </span>
            )}
          </div>

          {quizDone ? (
            // Results
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 72, marginBottom: 20 }}>
                {quizScore >= 8 ? "🏆" : quizScore >= 5 ? "👍" : "💪"}
              </div>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: "#FFD84D", marginBottom: 8 }}>Quiz Complete!</h2>
              <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 32, fontSize: 14 }}>
                {quizScore} out of {quizEvents.length} correct
              </p>
              <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 99, marginBottom: 32, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 99, width: `${(quizScore / quizEvents.length) * 100}%`, background: quizScore >= 8 ? "#6bcb94" : quizScore >= 5 ? "#f5c842" : "#f4a0a0", transition: "width 0.6s ease" }} />
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={startQuiz} style={{ flex: 1, background: "rgba(255,216,77,0.12)", border: "0.5px solid rgba(255,216,77,0.3)", borderRadius: 14, padding: "14px 0", fontSize: 15, fontWeight: 600, color: "#FFD84D", cursor: "pointer" }}>
                  Try Again
                </button>
                <button onClick={() => setQuizMode(false)} style={{ flex: 1, background: "transparent", border: "0.5px solid rgba(255,255,255,0.2)", borderRadius: 14, padding: "14px 0", fontSize: 15, color: "rgba(255,255,255,0.7)", cursor: "pointer" }}>
                  Back to Timeline
                </button>
              </div>
            </div>
          ) : (
            // Question
            <div>
              {/* Progress bar */}
              <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 99, marginBottom: 32, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 99, background: "#FFD84D", width: `${(quizIndex / quizEvents.length) * 100}%`, transition: "width 0.3s ease" }} />
              </div>

              {/* Year prompt */}
              <div style={{ textAlign: "center", marginBottom: 32 }}>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>What happened in…</p>
                <div style={{ fontSize: 72, fontWeight: 800, color: "#FFD84D", letterSpacing: "-0.02em", lineHeight: 1, textShadow: "0 0 60px rgba(255,216,77,0.5)" }}>
                  {current.year}
                </div>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 8 }}>{current.century} century · {current.category}</p>
              </div>

              {/* Options */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {quizOptions.map(opt => {
                  const isCorrect = opt.id === current.id;
                  const isAnswered = quizAnswered !== null;
                  let bg = "rgba(255,255,255,0.06)";
                  let border = "0.5px solid rgba(255,255,255,0.1)";
                  let color = "rgba(255,255,255,0.85)";
                  if (isAnswered && isCorrect) { bg = "rgba(107,203,148,0.2)"; border = "0.5px solid #6bcb94"; color = "#6bcb94"; }
                  if (isAnswered && !isCorrect && quizAnswered === false) { /* wrong selected handled below */ }

                  return (
                    <button
                      key={opt.id}
                      disabled={isAnswered}
                      onClick={() => handleQuizAnswer(opt)}
                      style={{
                        background: bg, border, borderRadius: 14,
                        padding: "16px 20px", fontSize: 14, color,
                        cursor: isAnswered ? "default" : "pointer",
                        textAlign: "left", lineHeight: 1.5,
                        transition: "background 0.2s ease, border 0.2s ease",
                      }}
                    >
                      <span style={{ display: "block", fontWeight: 500 }}>{opt.english}</span>
                      <span style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>{opt.portuguese}</span>
                    </button>
                  );
                })}
              </div>

              {quizAnswered !== null && (
                <div style={{ marginTop: 20, textAlign: "center" }}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: quizAnswered ? "#6bcb94" : "#f4a0a0", marginBottom: 16 }}>
                    {quizAnswered ? "✓ Correct!" : `✗ It was: ${current.english}`}
                  </p>
                  <button onClick={nextQuestion} style={{ background: "#FFD84D", border: "none", borderRadius: 14, padding: "12px 36px", fontSize: 15, fontWeight: 700, color: "#1A1A2E", cursor: "pointer" }}>
                    {quizIndex + 1 < quizEvents.length ? "Next →" : "See Results"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    );
  }

  // ── Timeline mode ──────────────────────────────────────────────────────────
  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "0 0 80px" }}>

      {/* Cinematic overlay */}
      <div style={{ position: "fixed", inset: 0, background: "linear-gradient(160deg, rgba(10,6,30,0.85) 0%, rgba(14,30,60,0.80) 50%, rgba(30,8,18,0.83) 100%)", zIndex: 0, pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 580, padding: "32px 24px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48, lineHeight: 1, marginBottom: 16, filter: "drop-shadow(0 0 24px rgba(255,216,77,0.5))" }}>🗺️</div>
          <h1 style={{ fontSize: "clamp(20px,5vw,32px)", fontWeight: 700, color: "#FFD84D", letterSpacing: "0.03em", marginBottom: 6, textShadow: "0 0 40px rgba(255,216,77,0.5)" }}>
            Travel Through History
          </h1>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 24 }}>
            Explore the most important moments in Portuguese history
          </p>

          {/* Quiz button */}
          <button
            onClick={startQuiz}
            style={{ background: "rgba(255,216,77,0.12)", border: "0.5px solid rgba(255,216,77,0.35)", borderRadius: 14, padding: "10px 28px", fontSize: 14, fontWeight: 600, color: "#FFD84D", cursor: "pointer", letterSpacing: "0.02em" }}
          >
            ⚡ Test Your Knowledge
          </button>
        </div>

        {/* Category filter */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 28 }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                background: selectedCategory === cat ? "rgba(255,216,77,0.18)" : "rgba(255,255,255,0.05)",
                border: selectedCategory === cat ? "0.5px solid rgba(255,216,77,0.5)" : "0.5px solid rgba(255,255,255,0.1)",
                borderRadius: 20,
                padding: "5px 14px",
                fontSize: 12,
                fontWeight: selectedCategory === cat ? 600 : 400,
                color: selectedCategory === cat ? "#FFD84D" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.15s ease",
                letterSpacing: "0.02em",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Event count */}
        <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.25)", marginBottom: 24, letterSpacing: "0.05em" }}>
          {filtered.length} events
        </p>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.08)" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {filtered.map((event, i) => {
              const isExpanded = expandedId === event.id;
              const catColor = CATEGORY_COLORS[event.category] ?? "#888";
              const isLast = i === filtered.length - 1;

              return (
                <div key={event.id} style={{ display: "flex", gap: 0, paddingBottom: isLast ? 0 : 4 }}>
                  {/* Dot */}
                  <div style={{ flexShrink: 0, width: 56, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 16 }}>
                    <div style={{
                      width: 12, height: 12, borderRadius: "50%",
                      background: catColor,
                      border: "2px solid rgba(10,6,30,0.9)",
                      boxShadow: isExpanded ? `0 0 12px ${catColor}` : "none",
                      transition: "box-shadow 0.2s ease",
                      flexShrink: 0,
                    }} />
                  </div>

                  {/* Card */}
                  <div style={{ flex: 1, paddingTop: 8, paddingBottom: 8 }}>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setExpandedId(isExpanded ? null : event.id)}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setExpandedId(isExpanded ? null : event.id); }}
                      style={{
                        width: "100%", textAlign: "left", cursor: "pointer",
                      }}
                    >
                      <div style={{
                        background: isExpanded ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.03)",
                        border: isExpanded ? `0.5px solid ${catColor}40` : "0.5px solid rgba(255,255,255,0.06)",
                        borderRadius: 14, padding: "12px 16px",
                        transition: "background 0.2s ease, border 0.2s ease",
                      }}>
                        {/* Top row */}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                              <span style={{ fontSize: 18, fontWeight: 800, color: "#FFD84D", letterSpacing: "-0.01em" }}>
                                {event.year}
                              </span>
                              <span style={{
                                fontSize: 10, fontWeight: 500, color: catColor,
                                background: `${catColor}20`, borderRadius: 20,
                                padding: "2px 8px", letterSpacing: "0.05em",
                                textTransform: "uppercase",
                              }}>
                                {event.category}
                              </span>
                            </div>
                            <p style={{ fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.85)", lineHeight: 1.4, margin: 0 }}>
                              {event.english}
                            </p>
                          </div>
                          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", flexShrink: 0, paddingTop: 4 }}>
                            {isExpanded ? "▲" : "▼"}
                          </span>
                        </div>

                        {/* Expanded */}
                        {isExpanded && (
                          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "0.5px solid rgba(255,255,255,0.08)" }}>
                            {/* Portuguese */}
                            <p style={{ fontSize: 15, fontWeight: 500, color: "#FFD84D", lineHeight: 1.5, marginBottom: 16 }}>
                              {event.portuguese}
                            </p>

                            {/* TTS buttons */}
                            <div style={{ display: "flex", gap: 8 }}>
                              <button
                                onClick={(e) => { e.stopPropagation(); speak(event.english_tts); }}
                                style={{
                                  background: "rgba(255,255,255,0.07)", border: "0.5px solid rgba(255,255,255,0.12)",
                                  borderRadius: 10, padding: "7px 14px", fontSize: 12, color: "rgba(255,255,255,0.65)",
                                  cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
                                }}
                              >
                                🔊 English
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); speakPT(event.portuguese); }}
                                style={{
                                  background: "rgba(255,216,77,0.08)", border: "0.5px solid rgba(255,216,77,0.2)",
                                  borderRadius: 10, padding: "7px 14px", fontSize: 12, color: "#FFD84D",
                                  cursor: "pointer", display: "flex", alignItems: "center", gap: 5,
                                }}
                              >
                                🔊 Português
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Back */}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <button style={{ background: "transparent", border: "0.5px solid rgba(255,255,255,0.2)", borderRadius: 14, padding: "11px 28px", fontSize: 14, color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
              ← Back to Home
            </button>
          </Link>
        </div>

      </div>
    </main>
  );
}
