import Link from "next/link";
import HomeButton from "@/components/HomeButton";

const grammarTopics = [
  {
    slug: "common-adjectives",
    title: "Common adjectives",
    subtitle: "Adjetivos comuns",
  },
  {
    slug: "common-adverbs",
    title: "Common adverbs",
    subtitle: "Advérbios comuns",
  },
  {
    slug: "connectors-discourse-markers",
    title: "Connectors / discourse markers",
    subtitle: "Conectores / marcadores discursivos",
  },
  {
    slug: "core-verbs",
    title: "Core verbs",
    subtitle: "Verbos essenciais",
  },
  {
    slug: "high-frequency-verbs",
    title: "High-frequency verbs",
    subtitle: "Verbos de alta frequência",
  },
  {
    slug: "function-words",
    title: "Function words",
    subtitle: "Palavras funcionais",
  },
  {
    slug: "imperatives-requests",
    title: "Imperatives / requests",
    subtitle: "Imperativos / pedidos",
  },
  {
    slug: "modal-auxiliary-irregulars",
    title: "Modal / auxiliary / irregulars",
    subtitle: "Modais / auxiliares / irregulares",
  },
  {
    slug: "phrases-interjections",
    title: "Phrases & interjections",
    subtitle: "Frases e interjeições",
  },
  {
    slug: "question-words",
    title: "Question words",
    subtitle: "Palavras interrogativas",
  },
];

export default function GramaticaPage() {
  return (
    <main style={{ padding: "80px 20px", minHeight: "100vh" }}>
      <HomeButton />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="card" style={{ marginBottom: 20 }}>
          <p className="t-caps" style={{ marginBottom: 10 }}>
            Gramática
          </p>

          <h1 className="t-title" style={{ fontSize: 30, marginBottom: 8 }}>
            Gramática
          </h1>

          <p
            className="t-body"
            style={{ color: "rgba(26,26,46,0.7)", marginBottom: 24 }}
          >
            Escolhe um tema para estudar português de Portugal por blocos curtos e organizados.
          </p>

          <div style={{ display: "grid", gap: 16 }}>
            {grammarTopics.map((topic) => (
              <Link
                key={topic.slug}
                href={`/gramatica/${topic.slug}`}
                className="card fade-up"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "block",
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
                  {topic.title}
                </div>
                <div style={{ color: "rgba(26,26,46,0.68)" }}>
                  {topic.subtitle}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}