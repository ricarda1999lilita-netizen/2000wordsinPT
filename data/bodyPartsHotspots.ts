// Hotspot coordinates are percentages of the image container (0-100).
// x=0 is the left edge, x=100 the right edge.
// y=0 is the top edge, y=100 the bottom edge.
// All positions are approximate for a standard front-view standing figure.
// Adjust x/y values if a hotspot appears off-target on your specific image.

export type Hotspot = {
  id: string;
  english: string;
  portuguese: string;
  x: number; // % from left
  y: number; // % from top
};

export const HOTSPOTS: Hotspot[] = [
  // ─── Head ────────────────────────────────────────────────────
  { id: "head",     english: "Head",    portuguese: "Cabeça",      x: 50,   y: 6.5  },
  { id: "brain",    english: "Brain",   portuguese: "Cérebro",     x: 50,   y: 5.0  },
  { id: "hair",     english: "Hair",    portuguese: "Cabelo",      x: 50,   y: 3.5  },
  { id: "forehead", english: "Forehead",portuguese: "Testa",       x: 50,   y: 7.5  },
  { id: "eye",      english: "Eye",     portuguese: "Olho",        x: 44,   y: 9.5  },
  { id: "eyebrow",  english: "Eyebrow", portuguese: "Sobrancelha", x: 44,   y: 8.5  },
  { id: "ear",      english: "Ear",     portuguese: "Orelha",      x: 37,   y: 9.8  },
  { id: "nose",     english: "Nose",    portuguese: "Nariz",       x: 50,   y: 11.0 },
  { id: "cheek",    english: "Cheek",   portuguese: "Bochecha",    x: 43,   y: 11.5 },
  { id: "mouth",    english: "Mouth",   portuguese: "Boca",        x: 50,   y: 13.0 },
  { id: "lip",      english: "Lip",     portuguese: "Lábio",       x: 50,   y: 13.5 },
  { id: "tooth",    english: "Tooth",   portuguese: "Dente",       x: 47,   y: 13.8 },
  { id: "tongue",   english: "Tongue",  portuguese: "Língua",      x: 53,   y: 13.8 },
  { id: "chin",     english: "Chin",    portuguese: "Queixo",      x: 50,   y: 14.8 },

  // ─── Neck ────────────────────────────────────────────────────
  { id: "neck",     english: "Neck",    portuguese: "Pescoço",     x: 50,   y: 17.0 },
  { id: "throat",   english: "Throat",  portuguese: "Garganta",    x: 50,   y: 17.8 },

  // ─── Torso (front) ───────────────────────────────────────────
  { id: "shoulder", english: "Shoulder",portuguese: "Ombro",       x: 32,   y: 21.0 },
  { id: "chest",    english: "Chest",   portuguese: "Peito",       x: 50,   y: 26.5 },
  { id: "breast",   english: "Breast",  portuguese: "Seio",        x: 44,   y: 28.5 },
  { id: "heart",    english: "Heart",   portuguese: "Coração",     x: 43,   y: 28.0 },
  { id: "lungs",    english: "Lungs",   portuguese: "Pulmões",     x: 57,   y: 27.5 },
  { id: "stomach",  english: "Stomach", portuguese: "Estômago",    x: 50,   y: 36.0 },
  { id: "liver",    english: "Liver",   portuguese: "Fígado",      x: 57,   y: 35.0 },
  { id: "belly",    english: "Belly",   portuguese: "Barriga",     x: 50,   y: 41.0 },
  { id: "navel",    english: "Navel",   portuguese: "Umbigo",      x: 50,   y: 44.5 },
  { id: "hip",      english: "Hip",     portuguese: "Anca",        x: 40,   y: 50.0 },

  // ─── Arm (left side of image = person's right arm) ───────────
  { id: "arm",      english: "Arm",     portuguese: "Braço",       x: 27,   y: 33.0 },
  { id: "elbow",    english: "Elbow",   portuguese: "Cotovelo",    x: 24,   y: 40.5 },
  { id: "wrist",    english: "Wrist",   portuguese: "Pulso",       x: 22,   y: 50.0 },
  { id: "hand",     english: "Hand",    portuguese: "Mão",         x: 21,   y: 54.5 },
  { id: "palm",     english: "Palm",    portuguese: "Palma",       x: 21,   y: 57.0 },
  { id: "finger",   english: "Finger",  portuguese: "Dedo",        x: 20,   y: 59.5 },
  { id: "nail",     english: "Nail",    portuguese: "Unha",        x: 19,   y: 61.0 },
  { id: "skin",     english: "Skin",    portuguese: "Pele",        x: 24,   y: 44.0 },

  // ─── Leg (left side of image) ────────────────────────────────
  { id: "groin",    english: "Groin",   portuguese: "Virilha",     x: 47,   y: 52.5 },
  { id: "leg",      english: "Leg",     portuguese: "Perna",       x: 41,   y: 61.0 },
  { id: "thigh",    english: "Thigh",   portuguese: "Coxa",        x: 41,   y: 58.0 },
  { id: "knee",     english: "Knee",    portuguese: "Joelho",      x: 41,   y: 71.5 },
  { id: "shin",     english: "Shin",    portuguese: "Canela",      x: 41,   y: 78.5 },
  { id: "ankle",    english: "Ankle",   portuguese: "Tornozelo",   x: 41,   y: 87.0 },
  { id: "foot",     english: "Foot",    portuguese: "Pé",          x: 41,   y: 92.0 },
  { id: "toe",      english: "Toe",     portuguese: "Dedo do pé",  x: 42,   y: 95.0 },
];
