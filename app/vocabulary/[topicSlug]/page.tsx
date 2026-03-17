"use client";

import { use, useState } from "react";
import Link from "next/link";

import { bodyHealthCards } from "@/data/vocabulary/body-health";
import { foodDrinkCards } from "@/data/vocabulary/food-drink";
import { emotionsTraitsCards } from "@/data/vocabulary/emotions-traits";
import { homeDailyLifeCards } from "@/data/vocabulary/home-daily-life";
import { legalCivicInstitutionsCards } from "@/data/vocabulary/legal-civic-institutions";
import { movementPositionCards } from "@/data/vocabulary/movement-position";
import { natureWeatherCards } from "@/data/vocabulary/nature-weather";
import { peopleRelationshipsCards } from "@/data/vocabulary/people-relationships";
import { numbersDatesTimeCards } from "@/data/vocabulary/numbers-dates-time";
import { placesTravelCards } from "@/data/vocabulary/places-travel";
import { technologyMediaCards } from "@/data/vocabulary/technology-media";
import { workBusinessMoneyCards } from "@/data/vocabulary/work-business-money";
import { colorsShapesCards } from "@/data/vocabulary/colors-shapes";

type Props = {
  params: Promise<{
    topicSlug: string;
  }>;
};

type Card = {
  pt: string;
  en: string;
};

const topicLabels: Record<string, string> = {
  "body-health": "Body & health",
  "colors-shapes": "Colors & shapes",
  "emotions-traits": "Emotions & traits",
  "food-drink": "Food & drink",
  "home-daily-life": "Home & daily life",
  "legal-civic-institutions": "Legal / civic & institutions",
  "movement-position": "Movement & position",
  "nature-weather": "Nature & weather",
  "people-relationships": "People & relationships",
  "numbers-dates-time": "Numbers / dates / time",
  "places-travel": "Places & travel",
  "technology-media": "Technology & media",
  "work-business-money": "Work, business & money",
};

const vocabularyCards: Record<string, Card[]> = {
  "body-health": bodyHealthCards,
  "food-drink": foodDrinkCards,
  "emotions-traits": emotionsTraitsCards,
  "home-daily-life": homeDailyLifeCards,
  "legal-civic-institutions": legalCivicInstitutionsCards,
  "movement-position": movementPositionCards,
  "nature-weather": natureWeatherCards,
  "people-relationships": peopleRelationshipsCards,
  "numbers-dates-time": numbersDatesTimeCards,
  "places-travel": placesTravelCards,
  "technology-media": technologyMediaCards,
  "work-business-money": workBusinessMoneyCards,
  "colors-shapes": colorsShapesCards,
};

export default function VocabularyTopicPage({ params }: Props) {
  const { topicSlug } = use(params);

  const title = topicLabels[topicSlug] || topicSlug;
  const cards = vocabularyCards[topicSlug] || [];

  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  function toggleCard(index: number) {
    setFlipped((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  }

  return (
    <main
      style={{
        padding: "80px 20px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: 700 }}>
        
        {/* BOTÃO HOME */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <button
            style={{
              marginBottom: 20,
              padding: "10px 16px",
              borderRadius: 12,
              border: "none",
              background: "#f3f4f6",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            ← Home
          </button>
        </Link>

        <h1 style={{ fontSize: 32, marginBottom: 12 }}>{title}</h1>

        <p style={{ marginBottom: 24 }}>
          Clica num cartão para ver a tradução.
        </p>

        {cards.length === 0 ? (
          <p>Esta categoria ainda não tem flashcards.</p>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {cards.map((card, index) => {
              const isFlipped = !!flipped[index];

              return (
                <button
                  key={index}
                  onClick={() => toggleCard(index)}
                  style={{
                    padding: 24,
                    borderRadius: 14,
                    border: "none",
                    background: "white",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 14, opacity: 0.6, marginBottom: 8 }}>
                    Flashcard {index + 1}
                  </div>

                  <div style={{ fontSize: 28, fontWeight: 700 }}>
                    {isFlipped ? card.en : card.pt}
                  </div>

                  <div style={{ marginTop: 8, opacity: 0.7 }}>
                    {isFlipped ? "English" : "Português"}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}