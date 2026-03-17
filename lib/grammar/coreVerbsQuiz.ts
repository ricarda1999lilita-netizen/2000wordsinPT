import { coreVerbs } from "@/data/grammar/core-verbs";

export type QuizQuestion = {
  prompt: string;
  answer: string;
  options: string[];
};

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function generateCoreVerbsQuiz(count = 8): QuizQuestion[] {
  const items = shuffle(coreVerbs).slice(0, count);
  return items.map((item) => {
    const distractors = shuffle(
      coreVerbs.filter((x) => x.pt !== item.pt).map((x) => x.en)
    ).slice(0, 3);
    return {
      prompt: item.pt,
      answer: item.en,
      options: shuffle([item.en, ...distractors]),
    };
  });
}
