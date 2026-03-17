"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Confetti({ active }: { active: boolean }) {
  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#D6EAFF", "#D4F0E0", "#FFF3CC", "#FFE4CC", "#1A1A2E"],
      scalar: 0.9,
    });
  }, [active]);

  return null;
}
