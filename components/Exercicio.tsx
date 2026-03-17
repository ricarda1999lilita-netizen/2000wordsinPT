"use client";

import { useState } from "react";
import { Exercicio as ExercicioType } from "@/types";

// ── Helpers ─────────────────────────────────────────────────────────────────

const normalize = (s: string) =>
  s.toLowerCase().replace(/[.,!?;:…""''«»]/g, "").replace(/\s+/g, " ").trim();

const phraseSize = (text: string) =>
  text.length > 90 ? 13 : text.length > 60 ? 15 : text.length > 35 ? 17 : 20;

function classeOpcao(opcao: string, sel: string | null, done: boolean, resposta: string) {
  if (!done) return "quiz-option";
  if (normalize(opcao) === normalize(resposta)) return "quiz-option correct";
  if (opcao === sel) return "quiz-option wrong";
  return "quiz-option muted";
}

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "pt-PT";
  u.rate = 0.82;
  window.speechSynthesis.speak(u);
}

// ── Shared types ─────────────────────────────────────────────────────────────

interface Props {
  exercicio: ExercicioType;
  onResposta: (correto: boolean) => void;
}

// ── QuestionCard wrapper ──────────────────────────────────────────────────────

function QuestionCard({ label, text, hint }: { label: string; text: string; hint?: string }) {
  return (
    <div className="card card-yellow" style={{ textAlign: "center" }}>
      <p className="t-caps" style={{ color: "rgba(26,26,46,0.45)", marginBottom: 10 }}>{label}</p>
      <p className="t-title" style={{ fontSize: phraseSize(text), lineHeight: 1.4 }}>{text}</p>
      {hint && <p style={{ fontSize: 13, color: "rgba(26,26,46,0.4)", marginTop: 8, fontStyle: "italic" }}>{hint}</p>}
    </div>
  );
}

// ── 1. Flashcard ──────────────────────────────────────────────────────────────

function FlashcardEx({ exercicio, onResposta }: Props) {
  const [virado, setVirado] = useState(false);
  const [done, setDone] = useState(false);

  const respond = (correto: boolean) => {
    if (done) return;
    setDone(true);
    setTimeout(() => onResposta(correto), 300);
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <p className="t-caps" style={{ textAlign: "center", color: "rgba(26,26,46,0.4)" }}>
        Flashcard — sabes esta frase?
      </p>

      {/* Flip card */}
      <div onClick={() => setVirado((v) => !v)} style={{ perspective: "1000px", cursor: "pointer", userSelect: "none" }}>
        <div style={{
          position: "relative", width: "100%", height: 200,
          transformStyle: "preserve-3d",
          transform: virado ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.45s ease",
        }}>
          {/* Front — PT */}
          <div style={{
            position: "absolute", inset: 0, background: "var(--blue)",
            border: "0.5px solid rgba(26,26,46,0.08)", borderRadius: "var(--radius)",
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", backfaceVisibility: "hidden", padding: 28,
          }}>
            <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 10 }}>Português</p>
            <p className="t-title" style={{ fontSize: phraseSize(exercicio.pergunta), textAlign: "center", lineHeight: 1.4 }}>
              {exercicio.pergunta}
            </p>
            <p className="t-caps" style={{ color: "rgba(26,26,46,0.35)", marginTop: 14 }}>Toca para ver</p>
          </div>
          {/* Back — EN */}
          <div style={{
            position: "absolute", inset: 0, background: "var(--green)",
            border: "0.5px solid rgba(26,26,46,0.08)", borderRadius: "var(--radius)",
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", backfaceVisibility: "hidden",
            transform: "rotateY(180deg)", padding: 28,
          }}>
            <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 10 }}>English</p>
            <p className="t-title" style={{ fontSize: phraseSize(exercicio.resposta), textAlign: "center", lineHeight: 1.4 }}>
              {exercicio.resposta}
            </p>
          </div>
        </div>
      </div>

      {virado && !done && (
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" style={{ flex: 1 }} onClick={() => respond(false)}>
            Não sabia
          </button>
          <button className="btn-primary" style={{ flex: 1, background: "#3a7d5e" }} onClick={() => respond(true)}>
            Sabia ✓
          </button>
        </div>
      )}
    </div>
  );
}

// ── 2. Multiple Choice ────────────────────────────────────────────────────────

function MultipleChoiceEx({ exercicio, onResposta }: Props) {
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const verificar = (opcao: string) => {
    if (done) return;
    const correto = normalize(opcao) === normalize(exercicio.resposta);
    setSel(opcao);
    setDone(true);
    setTimeout(() => onResposta(correto), 900);
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <QuestionCard label="O que significa em inglês?" text={exercicio.pergunta} />
      <div style={{ display: "grid", gap: 10 }}>
        {exercicio.opcoes?.map((op) => (
          <button key={op} className={classeOpcao(op, sel, done, exercicio.resposta)} onClick={() => verificar(op)} disabled={done}>
            {op}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── 3. Match ──────────────────────────────────────────────────────────────────

function MatchEx({ exercicio, onResposta }: Props) {
  const pares = exercicio.pares ?? [];
  const [enList] = useState(() => [...pares].sort(() => Math.random() - 0.5));
  const [ptList] = useState(() => [...pares].sort(() => Math.random() - 0.5));
  const [selEN, setSelEN] = useState<string | null>(null);
  const [selPT, setSelPT] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState(false);

  const checkMatch = (enId: string, ptId: string) => {
    if (enId === ptId) {
      setMatched((prev) => {
        const next = new Set([...prev, enId]);
        if (next.size === pares.length) setTimeout(() => onResposta(true), 700);
        return next;
      });
      setSelEN(null);
      setSelPT(null);
    } else {
      setWrongPair(true);
      setTimeout(() => { setSelEN(null); setSelPT(null); setWrongPair(false); }, 700);
    }
  };

  const tapEN = (id: string) => {
    if (matched.has(id) || wrongPair) return;
    const next = selEN === id ? null : id;
    setSelEN(next);
    if (next && selPT) checkMatch(next, selPT);
  };

  const tapPT = (id: string) => {
    if (matched.has(id) || wrongPair) return;
    const next = selPT === id ? null : id;
    setSelPT(next);
    if (selEN && next) checkMatch(selEN, next);
  };

  const itemClass = (id: string, selId: string | null, side: "en" | "pt") => {
    if (matched.has(id)) return "match-item done";
    if (wrongPair && selId === id) return "match-item wrong";
    if (selId === id) return "match-item sel";
    return "match-item";
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="card card-yellow" style={{ textAlign: "center" }}>
        <p className="t-caps" style={{ color: "rgba(26,26,46,0.45)", marginBottom: 4 }}>Correspondência</p>
        <p style={{ fontSize: 14, color: "rgba(26,26,46,0.5)" }}>
          Seleciona um inglês e o português correto
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {/* EN column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 2, textAlign: "center" }}>English</p>
          {enList.map((p) => (
            <button key={p.id} className={itemClass(p.id, selEN, "en")} onClick={() => tapEN(p.id)} disabled={matched.has(p.id)}>
              {p.en}
            </button>
          ))}
        </div>
        {/* PT column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 2, textAlign: "center" }}>Português</p>
          {ptList.map((p) => (
            <button key={p.id} className={itemClass(p.id, selPT, "pt")} onClick={() => tapPT(p.id)} disabled={matched.has(p.id)}>
              {p.pt}
            </button>
          ))}
        </div>
      </div>

      <p style={{ textAlign: "center", fontSize: 13, color: "rgba(26,26,46,0.35)" }}>
        {matched.size} / {pares.length} correspondências
      </p>
    </div>
  );
}

// ── 4 & 5. Translate ──────────────────────────────────────────────────────────

function TranslateEx({ exercicio, onResposta }: Props) {
  const [valor, setValor] = useState("");
  const [done, setDone] = useState(false);
  const [correto, setCorreto] = useState<boolean | null>(null);
  const isPtEn = exercicio.tipo === "translate_pt_en";

  const verificar = () => {
    if (done || !valor.trim()) return;
    const ok = normalize(valor) === normalize(exercicio.resposta);
    setCorreto(ok);
    setDone(true);
    setTimeout(() => onResposta(ok), 1200);
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <QuestionCard
        label={isPtEn ? "Traduz para inglês" : "Traduz para português"}
        text={exercicio.pergunta}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input
          type="text"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !done && verificar()}
          disabled={done}
          placeholder={isPtEn ? "Write in English…" : "Escreve em português…"}
          style={{
            border: "0.5px solid var(--border)", borderRadius: "var(--radius)",
            padding: "14px 18px", fontSize: 16, outline: "none",
            background: done ? "transparent" : "#fff", transition: "border-color 0.2s",
          }}
        />
        {!done ? (
          <button className="btn-primary" onClick={verificar} disabled={!valor.trim()}>
            Verificar
          </button>
        ) : (
          <div style={{
            borderRadius: "var(--radius)", padding: "14px 18px", textAlign: "center",
            background: correto ? "var(--green)" : "#FFE4E4",
            border: "0.5px solid var(--border)", fontSize: 15, fontWeight: 500,
          }}>
            {correto ? "✓ Correto!" : `✗ Era: ${exercicio.resposta}`}
          </div>
        )}
      </div>
    </div>
  );
}

// ── 6. Sentence Builder ───────────────────────────────────────────────────────

function SentenceBuilderEx({ exercicio, onResposta }: Props) {
  const [available, setAvailable] = useState<string[]>(exercicio.tokens ?? []);
  const [built, setBuilt] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [correto, setCorreto] = useState<boolean | null>(null);

  const addToken = (idx: number) => {
    if (done) return;
    const token = available[idx];
    setAvailable((a) => a.filter((_, i) => i !== idx));
    setBuilt((b) => [...b, token]);
  };

  const removeToken = (idx: number) => {
    if (done) return;
    const token = built[idx];
    setBuilt((b) => b.filter((_, i) => i !== idx));
    setAvailable((a) => [...a, token]);
  };

  const verificar = () => {
    if (done) return;
    const ok = normalize(built.join(" ")) === normalize(exercicio.resposta);
    setCorreto(ok);
    setDone(true);
    setTimeout(() => onResposta(ok), 1400);
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <QuestionCard label="Constrói a frase em português" text={exercicio.pergunta} />

      {/* Build zone */}
      <div style={{
        border: "0.5px solid var(--border)", borderRadius: "var(--radius)",
        padding: "14px 16px", minHeight: 60, display: "flex", flexWrap: "wrap", gap: 8,
        background: done && correto ? "var(--green)" : done ? "#FFE4E4" : "#fff",
      }}>
        {built.length === 0
          ? <p style={{ color: "rgba(26,26,46,0.3)", fontSize: 14, lineHeight: "32px" }}>Toca nas palavras abaixo…</p>
          : built.map((t, i) => (
            <button key={i} className="token placed" onClick={() => removeToken(i)} disabled={done}>
              {t} ×
            </button>
          ))
        }
      </div>

      {/* Available tokens */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {available.map((t, i) => (
          <button key={i} className="token" onClick={() => addToken(i)} disabled={done}>
            {t}
          </button>
        ))}
      </div>

      {!done ? (
        <button className="btn-primary" onClick={verificar} disabled={built.length === 0}>
          Verificar
        </button>
      ) : (
        <div style={{
          borderRadius: "var(--radius)", padding: "14px 18px", textAlign: "center",
          background: correto ? "var(--green)" : "#FFE4E4",
          border: "0.5px solid var(--border)", fontSize: 15, fontWeight: 500,
        }}>
          {correto ? "✓ Correto!" : `✗ Era: ${exercicio.resposta}`}
        </div>
      )}
    </div>
  );
}

// ── 7. Fill Blank ─────────────────────────────────────────────────────────────

function FillBlankEx({ exercicio, onResposta }: Props) {
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const verificar = (opcao: string) => {
    if (done) return;
    const correto = normalize(opcao) === normalize(exercicio.resposta);
    setSel(opcao);
    setDone(true);
    setTimeout(() => onResposta(correto), 900);
  };

  const parts = (exercicio.contexto ?? "___").split("___");
  const fillColor = !done
    ? "rgba(26,26,46,0.08)"
    : sel && normalize(sel) === normalize(exercicio.resposta)
    ? "#6bcb94"
    : "#f4a0a0";

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Gapped sentence card */}
      <div className="card card-yellow" style={{ textAlign: "center" }}>
        <p className="t-caps" style={{ color: "rgba(26,26,46,0.45)", marginBottom: 10 }}>Preenche o espaço em branco</p>
        <p style={{ fontSize: phraseSize(exercicio.contexto ?? ""), lineHeight: 1.6, fontWeight: 400 }}>
          {parts[0]}
          <span style={{
            background: fillColor, padding: "1px 10px", borderRadius: 6,
            fontWeight: 500, transition: "background 0.3s",
            display: "inline-block", minWidth: 60, textAlign: "center",
          }}>
            {sel ?? "___"}
          </span>
          {parts[1] ?? ""}
        </p>
        {exercicio.pergunta && (
          <p style={{ fontSize: 13, color: "rgba(26,26,46,0.4)", marginTop: 10, fontStyle: "italic" }}>
            {exercicio.pergunta}
          </p>
        )}
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {exercicio.opcoes?.map((op) => (
          <button key={op} className={classeOpcao(op, sel, done, exercicio.resposta)} onClick={() => verificar(op)} disabled={done}>
            {op}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── 8. Conversation ───────────────────────────────────────────────────────────

function ConversationEx({ exercicio, onResposta }: Props) {
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const verificar = (opcao: string) => {
    if (done) return;
    const correto = normalize(opcao) === normalize(exercicio.resposta);
    setSel(opcao);
    setDone(true);
    setTimeout(() => onResposta(correto), 900);
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Chat bubble */}
      <div style={{
        background: "var(--blue)", border: "0.5px solid rgba(26,26,46,0.08)",
        borderRadius: "var(--radius)", padding: "20px 24px",
      }}>
        <p className="t-caps" style={{ color: "rgba(26,26,46,0.4)", marginBottom: 8 }}>Alguém diz:</p>
        <p style={{ fontSize: phraseSize(exercicio.pergunta), lineHeight: 1.4, fontStyle: "italic" }}>
          "{exercicio.pergunta}"
        </p>
      </div>

      <p className="t-label" style={{ textAlign: "center", color: "rgba(26,26,46,0.55)" }}>
        {exercicio.contexto ?? "Como responderia em português?"}
      </p>

      <div style={{ display: "grid", gap: 10 }}>
        {exercicio.opcoes?.map((op) => (
          <button key={op} className={classeOpcao(op, sel, done, exercicio.resposta)} onClick={() => verificar(op)} disabled={done}
            style={{ fontSize: phraseSize(op) }}>
            {op}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── 9. Listening ──────────────────────────────────────────────────────────────

function ListeningEx({ exercicio, onResposta }: Props) {
  const [played, setPlayed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handlePlay = () => {
    speak(exercicio.pergunta);
    setPlayed(true);
  };

  const verificar = (opcao: string) => {
    if (done) return;
    const correto = normalize(opcao) === normalize(exercicio.resposta);
    setSel(opcao);
    setDone(true);
    setTimeout(() => onResposta(correto), 900);
  };

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Listening card */}
      <div className="listen-card">
        <p className="t-caps" style={{ color: "rgba(26,26,46,0.45)" }}>Ouça e escolha o significado</p>
        <button className="listen-btn" onClick={handlePlay} title="Ouvir">
          🔊
        </button>
        {played && (
          <button
            onClick={() => setRevealed((r) => !r)}
            style={{
              fontSize: 12, color: "rgba(26,26,46,0.4)", background: "none",
              border: "none", cursor: "pointer", textDecoration: "underline",
            }}
          >
            {revealed ? "Esconder texto" : "Ver texto"}
          </button>
        )}
        {revealed && (
          <p style={{ fontSize: phraseSize(exercicio.pergunta), lineHeight: 1.4, color: "rgba(26,26,46,0.7)" }}>
            {exercicio.pergunta}
          </p>
        )}
      </div>

      {played && (
        <div style={{ display: "grid", gap: 10 }}>
          {exercicio.opcoes?.map((op) => (
            <button key={op} className={classeOpcao(op, sel, done, exercicio.resposta)} onClick={() => verificar(op)} disabled={done}>
              {op}
            </button>
          ))}
        </div>
      )}

      {!played && (
        <p style={{ textAlign: "center", fontSize: 13, color: "rgba(26,26,46,0.35)" }}>
          Toca em 🔊 para começar
        </p>
      )}
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function Exercicio({ exercicio, onResposta }: Props) {
  switch (exercicio.tipo) {
    case "flashcard":        return <FlashcardEx       exercicio={exercicio} onResposta={onResposta} />;
    case "match":            return <MatchEx            exercicio={exercicio} onResposta={onResposta} />;
    case "translate_pt_en":
    case "translate_en_pt":  return <TranslateEx        exercicio={exercicio} onResposta={onResposta} />;
    case "sentence_builder": return <SentenceBuilderEx  exercicio={exercicio} onResposta={onResposta} />;
    case "fill_blank":       return <FillBlankEx        exercicio={exercicio} onResposta={onResposta} />;
    case "conversation":     return <ConversationEx     exercicio={exercicio} onResposta={onResposta} />;
    case "listening":        return <ListeningEx        exercicio={exercicio} onResposta={onResposta} />;
    case "multiple_choice":
    default:                 return <MultipleChoiceEx   exercicio={exercicio} onResposta={onResposta} />;
  }
}
