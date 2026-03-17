import Link from "next/link";
import HomeButton from "@/components/HomeButton";
import GrammarQuiz from "@/components/GrammarQuiz";
import { generateCommonAdjectivesQuiz } from "@/lib/grammar/commonAdjectivesQuiz";
import { generateCommonAdverbsQuiz } from "@/lib/grammar/commonAdverbsQuiz";
import { generateConnectorsDiscourseMarkersQuiz } from "@/lib/grammar/connectorsDiscourseMarkersQuiz";
import { generateCoreVerbsQuiz } from "@/lib/grammar/coreVerbsQuiz";
import { generateHighFrequencyVerbsQuiz } from "@/lib/grammar/highFrequencyVerbsQuiz";
import { generateFunctionWordsQuiz } from "@/lib/grammar/functionWordsQuiz";
import { generateImperativesRequestsQuiz } from "@/lib/grammar/imperativesRequestsQuiz";
import { generateModalAuxiliaryIrregularsQuiz } from "@/lib/grammar/modalAuxiliaryIrregularsQuiz";
import { generatePhrasesInterjectionsQuiz } from "@/lib/grammar/phrasesInterjectionsQuiz";
import { generateQuestionWordsQuiz } from "@/lib/grammar/questionWordsQuiz";

type Props = {
  params: Promise<{ topicSlug: string }>;
};

const topicLabels: Record<string, { title: string; subtitle: string }> = {
  "common-adjectives": {
    title: "Common adjectives",
    subtitle: "Adjetivos comuns",
  },
  "common-adverbs": {
    title: "Common adverbs",
    subtitle: "Advérbios comuns",
  },
  "connectors-discourse-markers": {
    title: "Connectors / discourse markers",
    subtitle: "Conectores / marcadores discursivos",
  },
  "core-verbs": {
    title: "Core verbs",
    subtitle: "Verbos essenciais",
  },
  "high-frequency-verbs": {
    title: "High-frequency verbs",
    subtitle: "Verbos de alta frequência",
  },
  "function-words": {
    title: "Function words",
    subtitle: "Palavras funcionais",
  },
  "imperatives-requests": {
    title: "Imperatives / requests",
    subtitle: "Imperativos / pedidos",
  },
  "modal-auxiliary-irregulars": {
    title: "Modal / auxiliary / irregulars",
    subtitle: "Modais / auxiliares / irregulares",
  },
  "phrases-interjections": {
    title: "Phrases & interjections",
    subtitle: "Frases e interjeições",
  },
  "question-words": {
    title: "Question words",
    subtitle: "Palavras interrogativas",
  },
};

export default async function GrammarTopicPage({ params }: Props) {
  const { topicSlug } = await params;
  const topic = topicLabels[topicSlug];

  if (!topic) {
    return (
      <main style={{ padding: "80px 20px" }}>
        <HomeButton />
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h1>Tema não encontrado</h1>
          <Link href="/gramatica">Voltar à Gramática</Link>
        </div>
      </main>
    );
  }

  const quiz =
    topicSlug === "common-adjectives"
      ? generateCommonAdjectivesQuiz(8)
      : topicSlug === "common-adverbs"
      ? generateCommonAdverbsQuiz(8)
      : topicSlug === "connectors-discourse-markers"
      ? generateConnectorsDiscourseMarkersQuiz(8)
      : topicSlug === "core-verbs"
      ? generateCoreVerbsQuiz(8)
      : topicSlug === "high-frequency-verbs"
      ? generateHighFrequencyVerbsQuiz(8)
      : topicSlug === "function-words"
      ? generateFunctionWordsQuiz(8)
      : topicSlug === "imperatives-requests"
      ? generateImperativesRequestsQuiz(8)
      : topicSlug === "modal-auxiliary-irregulars"
      ? generateModalAuxiliaryIrregularsQuiz(8)
      : topicSlug === "phrases-interjections"
      ? generatePhrasesInterjectionsQuiz(8)
      : topicSlug === "question-words"
      ? generateQuestionWordsQuiz(8)
      : [];

  return (
    <main
      style={{
        background: "transparent",
        minHeight: "100vh",
        padding: "80px 20px 40px",
      }}
    >
      <HomeButton />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="card" style={{ marginBottom: 20 }}>
          <p className="t-caps" style={{ marginBottom: 10 }}>
            Gramática
          </p>

          <h1 className="t-title" style={{ fontSize: 30, marginBottom: 8 }}>
            {topic.title}
          </h1>

          <p
            className="t-body"
            style={{ color: "rgba(26,26,46,0.7)", marginBottom: 24 }}
          >
            {topic.subtitle}
          </p>

          {topicSlug === "common-adjectives" ||
          topicSlug === "common-adverbs" ||
          topicSlug === "connectors-discourse-markers" ||
          topicSlug === "core-verbs" ||
          topicSlug === "high-frequency-verbs" ||
          topicSlug === "function-words" ||
          topicSlug === "imperatives-requests" ||
          topicSlug === "modal-auxiliary-irregulars" ||
          topicSlug === "phrases-interjections" ||
          topicSlug === "question-words" ? (
            <>
              <div
                style={{
                  marginBottom: 24,
                  padding: 20,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.75)",
                  border: "0.5px solid rgba(26,26,46,0.08)",
                }}
              >
                <p style={{ margin: 0, fontSize: 16 }}>
                  Mini quiz aleatório gerado sempre que entras nesta página.
                </p>
              </div>

              <div
                style={{
                  marginBottom: 24,
                  padding: 20,
                  borderRadius: 16,
                  background: "rgba(212,240,224,0.7)",
                  border: "0.5px solid rgba(26,26,46,0.08)",
                }}
              >
                <strong>Progress tracking</strong>
                <p style={{ margin: "8px 0 0" }}>
                  Estado atual: visual. No próximo passo ligamos pontuação real
                  e guardamos progresso por utilizador.
                </p>
              </div>

              <GrammarQuiz questions={quiz} />
            </>
          ) : (
            <div
              style={{
                padding: 20,
                borderRadius: 16,
                background: "rgba(255,255,255,0.7)",
                border: "0.5px solid rgba(26,26,46,0.08)",
              }}
            >
              <p style={{ margin: 0, fontSize: 16 }}>
                Esta secção está pronta para receber o teu material de estudo.
              </p>
            </div>
          )}

          <div style={{ marginTop: 24 }}>
            <Link href="/gramatica" style={{ textDecoration: "none" }}>
              <button className="btn-ghost">← Voltar aos temas</button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}