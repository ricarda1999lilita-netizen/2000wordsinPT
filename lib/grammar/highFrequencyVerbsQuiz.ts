import { highFrequencyVerbs } from "@/data/grammar/high-frequency-verbs";

export type QuizQuestion = {
  prompt: string;
  answer: string;
  options: string[];
};

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function generateHighFrequencyVerbsQuiz(count = 8): QuizQuestion[] {
  const items = shuffle(highFrequencyVerbs).slice(0, count);
  return items.map((item) => {
    const distractors = shuffle(
      highFrequencyVerbs.filter((x) => x.pt !== item.pt).map((x) => x.en)
    ).slice(0, 3);
    return {
      prompt: item.pt,
      answer: item.en,
      options: shuffle([item.en, ...distractors]),
    };
  });
}
