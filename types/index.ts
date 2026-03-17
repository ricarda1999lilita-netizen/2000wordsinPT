export type PhrasePair = {
  id: string;
  english: string;
  portuguese: string;
};

export type LessonGroup = {
  id: string;
  unitId: string;
  title: string;
  phrases: PhrasePair[];
};

export interface Unidade {
  slug: string;
  icon: string;
  titulo: string;
  descricao: string;
  ordem: number;
}

export type TipoExercicio =
  | "flashcard"
  | "multiple_choice"
  | "match"
  | "translate_pt_en"
  | "translate_en_pt"
  | "sentence_builder"
  | "fill_blank"
  | "conversation"
  | "listening";

export interface ExercicioPar {
  id: string;
  pt: string;
  en: string;
}

export interface Exercicio {
  id: string;
  tipo: TipoExercicio;
  pergunta: string;   // main prompt shown in the question card
  resposta: string;   // correct answer string
  opcoes?: string[];  // multiple-choice options
  tokens?: string[];  // sentence_builder: shuffled PT word tokens (incl. distractors)
  contexto?: string;  // fill_blank: PT sentence with ___ ; conversation: scenario label
  pares?: ExercicioPar[]; // match: the pairs to match
}
