 "use client";

import { useState } from "react";

type QuizQuestion = {
  prompt: string;
  answer: string;
  options: string[];
};

type Props = {
  questions: QuizQuestion[];
};

export default function GrammarQuiz({ questions }: Props) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>(
    {}
  );

  function handleSelect(questionIndex: number, option: string) {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      {questions.map((q, index) => {
        const selected = selectedAnswers[index];
        const hasAnswered = selected !== undefined;

        return (
          <div key={index} className="card">
            <p className="t-caps" style={{ marginBottom: 8 }}>
              Pergunta {index + 1}
            </p>

            <h2 style={{ fontSize: 24, marginBottom: 16 }}>{q.prompt}</h2>

            <div style={{ display: "grid", gap: 10 }}>
              {q.options.map((option, i) => {
                const isSelected = selected === option;
                const isCorrect = option === q.answer;

                let className = "quiz-option";

                if (hasAnswered) {
                  if (isCorrect) className += " correct";
                  else if (isSelected && !isCorrect) className += " wrong";
                  else className += " muted";
                }

                return (
                  <button
                    key={i}
                    className={className}
                    onClick={() => handleSelect(index, option)}
                    disabled={hasAnswered}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <p
                style={{
                  marginTop: 14,
                  fontSize: 14,
                  color: "rgba(26,26,46,0.55)",
                }}
              >
                Resposta certa: {q.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

