 import { commonAdjectives } from "@/data/grammar/common-adjectives";

export type QuizQuestion = {
  prompt: string;
  answer: string;
  options: string[];
};

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function generateCommonAdjectivesQuiz(count = 8): QuizQuestion[] {
  const items = shuffle(commonAdjectives).slice(0, count);

  return items.map((item) => {
    const distractors = shuffle(
      commonAdjectives
        .filter((x) => x.pt !== item.pt)
        .map((x) => x.en)
    ).slice(0, 3);

    return {
      prompt: item.pt,
      answer: item.en,
      options: shuffle([item.en, ...distractors]),
    };
  });
}
