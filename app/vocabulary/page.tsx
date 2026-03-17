import Link from "next/link";

const vocabularyTopics = [
  { slug: "body-health", title: "Body & health", subtitle: "Corpo e saúde" },
  { slug: "colors-shapes", title: "Colors & shapes", subtitle: "Cores e formas" },
  { slug: "emotions-traits", title: "Emotions & traits", subtitle: "Emoções e traços" },
  { slug: "food-drink", title: "Food & drink", subtitle: "Comida e bebida" },
  { slug: "home-daily-life", title: "Home & daily life", subtitle: "Casa e vida diária" },
  { slug: "legal-civic-institutions", title: "Legal / civic & institutions", subtitle: "Legal / cívico e instituições" },
  { slug: "movement-position", title: "Movement & position", subtitle: "Movimento e posição" },
  { slug: "nature-weather", title: "Nature & weather", subtitle: "Natureza e tempo" },
  { slug: "people-relationships", title: "People & relationships", subtitle: "Pessoas e relações" },
  { slug: "numbers-dates-time", title: "Numbers / dates / time", subtitle: "Números / datas / tempo" },
  { slug: "places-travel", title: "Places & travel", subtitle: "Lugares e viagens" },
  { slug: "technology-media", title: "Technology & media", subtitle: "Tecnologia e media" },
  { slug: "work-business-money", title: "Work, business & money", subtitle: "Trabalho, negócios e dinheiro" },
];

export default function VocabularyPage() {
  return (
    <main
      style={{
        padding: "80px 20px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: 900 }}>
        <h1 style={{ fontSize: 32, marginBottom: 12 }}>Vocabulary</h1>

        <p style={{ marginBottom: 24 }}>
          Escolhe um tema para estudar vocabulário com flashcards.
        </p>

        <div style={{ display: "grid", gap: 16 }}>
          {vocabularyTopics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/vocabulary/${topic.slug}`}
              style={{
                display: "block",
                padding: 20,
                borderRadius: 12,
                background: "white",
                textDecoration: "none",
                color: "#111827",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{topic.title}</strong>
              <div style={{ marginTop: 6 }}>{topic.subtitle}</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}