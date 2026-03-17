import { PhrasePair, Exercicio, TipoExercicio } from "@/types";

// ── constants ───────────────────────────────────────────────────────────────

const SESSION_SIZE = 14; // individual exercises per session (+ 1 match)
const MATCH_SIZE   = 3;  // pairs per match exercise

const INDIVIDUAL_TYPES: TipoExercicio[] = [
  "flashcard",
  "multiple_choice",
  "translate_pt_en",
  "translate_en_pt",
  "sentence_builder",
  "fill_blank",
  "conversation",
  "listening",
];

// Portuguese stopwords — not useful to blank in fill_blank
const STOPWORDS = new Set([
  "a", "o", "as", "os", "e", "é", "em", "de", "do", "da", "dos", "das",
  "um", "uma", "que", "se", "ou", "ao", "aos", "às", "na", "no", "nos", "nas",
  "me", "te", "lhe", "lhes", "por", "para", "com", "não", "já", "só",
  "isto", "isso", "este", "esta", "mais", "mas", "tão", "seu", "sua",
]);

// ── utilities ───────────────────────────────────────────────────────────────

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function distractorPool(target: PhrasePair, all: PhrasePair[], count: number): PhrasePair[] {
  return shuffle(all.filter((p) => p.id !== target.id)).slice(0, count);
}

// ── per-type builders ───────────────────────────────────────────────────────

function buildFlashcard(phrase: PhrasePair): Exercicio {
  return {
    id: `ex-flash-${phrase.id}`,
    tipo: "flashcard",
    pergunta: phrase.portuguese,
    resposta: phrase.english,
  };
}

function buildMultipleChoice(phrase: PhrasePair, all: PhrasePair[]): Exercicio {
  const wrong = distractorPool(phrase, all, 3).map((p) => p.english);
  return {
    id: `ex-mc-${phrase.id}`,
    tipo: "multiple_choice",
    pergunta: phrase.portuguese,
    resposta: phrase.english,
    opcoes: shuffle([phrase.english, ...wrong]),
  };
}

function buildTranslatePtEn(phrase: PhrasePair): Exercicio {
  return {
    id: `ex-pten-${phrase.id}`,
    tipo: "translate_pt_en",
    pergunta: phrase.portuguese,
    resposta: phrase.english,
  };
}

function buildTranslateEnPt(phrase: PhrasePair): Exercicio {
  return {
    id: `ex-enpt-${phrase.id}`,
    tipo: "translate_en_pt",
    pergunta: phrase.english,
    resposta: phrase.portuguese,
  };
}

function buildSentenceBuilder(phrase: PhrasePair, all: PhrasePair[]): Exercicio {
  const correctTokens = phrase.portuguese.split(/\s+/).filter(Boolean);
  const distractors = shuffle(
    all
      .filter((p) => p.id !== phrase.id)
      .flatMap((p) => p.portuguese.split(/\s+/).filter(Boolean))
      .filter((w) => !correctTokens.includes(w))
  ).slice(0, 3);

  return {
    id: `ex-sb-${phrase.id}`,
    tipo: "sentence_builder",
    pergunta: phrase.english,
    resposta: phrase.portuguese,
    tokens: shuffle([...correctTokens, ...distractors]),
  };
}

function buildFillBlank(phrase: PhrasePair, all: PhrasePair[]): Exercicio {
  const words = phrase.portuguese.split(/\s+/).filter(Boolean);

  // Prefer content words: not stopwords, not first word, length > 3
  const candidates = words.filter(
    (w, i) => i > 0 && w.replace(/[.,!?;:]/g, "").length > 3 && !STOPWORDS.has(w.toLowerCase().replace(/[.,!?;:]/g, ""))
  );
  const rawTarget = candidates.length > 0 ? pick(candidates) : words[Math.floor(words.length / 2)];
  const target = rawTarget.replace(/[.,!?;:]/g, "");

  const contexto = phrase.portuguese.replace(rawTarget, "___");

  const distractors = shuffle(
    all
      .filter((p) => p.id !== phrase.id)
      .flatMap((p) => p.portuguese.split(/\s+/).filter(Boolean))
      .map((w) => w.replace(/[.,!?;:]/g, ""))
      .filter((w) => w !== target && w.length > 2 && !STOPWORDS.has(w.toLowerCase()))
  ).slice(0, 3);

  return {
    id: `ex-fb-${phrase.id}`,
    tipo: "fill_blank",
    pergunta: phrase.english,
    resposta: target,
    contexto,
    opcoes: shuffle([target, ...distractors]),
  };
}

function buildConversation(phrase: PhrasePair, all: PhrasePair[]): Exercicio {
  const wrong = distractorPool(phrase, all, 3).map((p) => p.portuguese);
  return {
    id: `ex-conv-${phrase.id}`,
    tipo: "conversation",
    pergunta: phrase.english,
    resposta: phrase.portuguese,
    opcoes: shuffle([phrase.portuguese, ...wrong]),
    contexto: "Como responderia em português?",
  };
}

function buildListening(phrase: PhrasePair, all: PhrasePair[]): Exercicio {
  const wrong = distractorPool(phrase, all, 3).map((p) => p.english);
  return {
    id: `ex-listen-${phrase.id}`,
    tipo: "listening",
    pergunta: phrase.portuguese,  // the "spoken" text
    resposta: phrase.english,
    opcoes: shuffle([phrase.english, ...wrong]),
  };
}

function buildMatch(phrases: PhrasePair[]): Exercicio {
  const selected = shuffle(phrases).slice(0, MATCH_SIZE);
  return {
    id: `ex-match-${selected.map((p) => p.id).join("-")}`,
    tipo: "match",
    pergunta: "Faz a correspondência",
    resposta: "",
    pares: selected.map((p) => ({ id: p.id, pt: p.portuguese, en: p.english })),
  };
}

// ── main export ─────────────────────────────────────────────────────────────

export function generateExercises(phrases: PhrasePair[]): Exercicio[] {
  if (phrases.length === 0) return [];

  const pool = shuffle(phrases).slice(0, SESSION_SIZE);
  const exercises: Exercicio[] = [];

  // One match exercise (uses phrases outside the individual pool when possible)
  if (phrases.length >= MATCH_SIZE) {
    exercises.push(buildMatch(phrases));
  }

  // Individual exercises — random type per phrase
  for (const phrase of pool) {
    const tipo = pick(INDIVIDUAL_TYPES);
    switch (tipo) {
      case "flashcard":        exercises.push(buildFlashcard(phrase)); break;
      case "multiple_choice":  exercises.push(buildMultipleChoice(phrase, phrases)); break;
      case "translate_pt_en":  exercises.push(buildTranslatePtEn(phrase)); break;
      case "translate_en_pt":  exercises.push(buildTranslateEnPt(phrase)); break;
      case "sentence_builder": exercises.push(buildSentenceBuilder(phrase, phrases)); break;
      case "fill_blank":       exercises.push(buildFillBlank(phrase, phrases)); break;
      case "conversation":     exercises.push(buildConversation(phrase, phrases)); break;
      case "listening":        exercises.push(buildListening(phrase, phrases)); break;
    }
  }

  return shuffle(exercises);
}
