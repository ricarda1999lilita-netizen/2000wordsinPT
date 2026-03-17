export type AnatomyPart = {
  id: string;
  english: string;
  portuguese: string;
  x: number;
  y: number;
  view: "front" | "back" | "both";
  sex: "both" | "male" | "female";
  group: "head" | "neck" | "torso" | "arm" | "hand" | "leg" | "foot" | "internal";
};

export const ANATOMY_PARTS: AnatomyPart[] = [
  // --- HEAD (front/both) ---
  { id: "hair",       english: "Hair",       portuguese: "Cabelo",       x: 80, y: 14,  view: "both",  sex: "both",   group: "head" },
  { id: "forehead",   english: "Forehead",   portuguese: "Testa",        x: 80, y: 26,  view: "both",  sex: "both",   group: "head" },
  { id: "eye",        english: "Eye",        portuguese: "Olho",         x: 64, y: 41,  view: "front", sex: "both",   group: "head" },
  { id: "eyebrow",    english: "Eyebrow",    portuguese: "Sobrancelha",  x: 62, y: 34,  view: "front", sex: "both",   group: "head" },
  { id: "eyelid",     english: "Eyelid",     portuguese: "Pálpebra",     x: 68, y: 41,  view: "front", sex: "both",   group: "head" },
  { id: "eyelashes",  english: "Eyelashes",  portuguese: "Pestanas",     x: 71, y: 38,  view: "front", sex: "both",   group: "head" },
  { id: "ear",        english: "Ear",        portuguese: "Orelha",       x: 44, y: 50,  view: "both",  sex: "both",   group: "head" },
  { id: "nose",       english: "Nose",       portuguese: "Nariz",        x: 80, y: 55,  view: "front", sex: "both",   group: "head" },
  { id: "cheek",      english: "Cheek",      portuguese: "Bochecha",     x: 56, y: 61,  view: "front", sex: "both",   group: "head" },
  { id: "mouth",      english: "Mouth",      portuguese: "Boca",         x: 80, y: 67,  view: "front", sex: "both",   group: "head" },
  { id: "lip",        english: "Lip",        portuguese: "Lábio",        x: 80, y: 71,  view: "front", sex: "both",   group: "head" },
  { id: "tooth",      english: "Tooth",      portuguese: "Dente",        x: 73, y: 69,  view: "front", sex: "both",   group: "head" },
  { id: "tongue",     english: "Tongue",     portuguese: "Língua",       x: 87, y: 69,  view: "front", sex: "both",   group: "head" },
  { id: "chin",       english: "Chin",       portuguese: "Queixo",       x: 80, y: 80,  view: "front", sex: "both",   group: "head" },

  // --- NECK ---
  { id: "neck",       english: "Neck",       portuguese: "Pescoço",      x: 80, y: 93,  view: "both",  sex: "both",   group: "neck" },
  { id: "throat",     english: "Throat",     portuguese: "Garganta",     x: 80, y: 91,  view: "front", sex: "both",   group: "neck" },

  // --- TORSO (front) ---
  { id: "shoulder",   english: "Shoulder",   portuguese: "Ombro",        x: 38, y: 109, view: "both",  sex: "both",   group: "torso" },
  { id: "chest",      english: "Chest",      portuguese: "Peito",        x: 80, y: 122, view: "front", sex: "both",   group: "torso" },
  { id: "breast",     english: "Breast",     portuguese: "Seio",         x: 68, y: 130, view: "front", sex: "female", group: "torso" },
  { id: "heart",      english: "Heart",      portuguese: "Coração",      x: 70, y: 125, view: "front", sex: "both",   group: "torso" },
  { id: "lungs",      english: "Lungs",      portuguese: "Pulmões",      x: 80, y: 128, view: "front", sex: "both",   group: "torso" },
  { id: "stomach",    english: "Stomach",    portuguese: "Estômago",     x: 80, y: 153, view: "front", sex: "both",   group: "torso" },
  { id: "belly",      english: "Belly",      portuguese: "Barriga",      x: 80, y: 163, view: "front", sex: "both",   group: "torso" },
  { id: "navel",      english: "Navel",      portuguese: "Umbigo",       x: 80, y: 172, view: "front", sex: "both",   group: "torso" },
  { id: "hip",        english: "Hip",        portuguese: "Anca",         x: 54, y: 193, view: "front", sex: "both",   group: "torso" },
  { id: "groin",      english: "Groin",      portuguese: "Virilha",      x: 80, y: 207, view: "front", sex: "both",   group: "torso" },
  { id: "penis",      english: "Penis",      portuguese: "Pénis",        x: 80, y: 212, view: "front", sex: "male",   group: "torso" },
  { id: "vagina",     english: "Vagina",     portuguese: "Vagina",       x: 80, y: 212, view: "front", sex: "female", group: "torso" },
  { id: "testicles",  english: "Testicles",  portuguese: "Testículos",   x: 75, y: 220, view: "front", sex: "male",   group: "torso" },
  { id: "scrotum",    english: "Scrotum",    portuguese: "Escroto",      x: 85, y: 220, view: "front", sex: "male",   group: "torso" },
  { id: "uterus",     english: "Uterus",     portuguese: "Útero",        x: 76, y: 218, view: "front", sex: "female", group: "torso" },
  { id: "ovaries",    english: "Ovaries",    portuguese: "Ovários",      x: 86, y: 218, view: "front", sex: "female", group: "torso" },

  // --- TORSO (back) ---
  { id: "back",       english: "Back",       portuguese: "Costas",       x: 80, y: 130, view: "back",  sex: "both",   group: "torso" },
  { id: "spine",      english: "Spine",      portuguese: "Coluna",       x: 80, y: 148, view: "back",  sex: "both",   group: "torso" },
  { id: "buttocks",   english: "Buttocks",   portuguese: "Nádegas",      x: 80, y: 207, view: "back",  sex: "both",   group: "torso" },

  // --- ARM ---
  { id: "arm",        english: "Arm",        portuguese: "Braço",        x: 27, y: 140, view: "both",  sex: "both",   group: "arm" },
  { id: "elbow",      english: "Elbow",      portuguese: "Cotovelo",     x: 24, y: 170, view: "both",  sex: "both",   group: "arm" },
  { id: "wrist",      english: "Wrist",      portuguese: "Pulso",        x: 21, y: 215, view: "both",  sex: "both",   group: "arm" },

  // --- HAND ---
  { id: "hand",       english: "Hand",       portuguese: "Mão",          x: 21, y: 234, view: "both",  sex: "both",   group: "hand" },
  { id: "palm",       english: "Palm",       portuguese: "Palma",        x: 21, y: 248, view: "front", sex: "both",   group: "hand" },
  { id: "finger",     english: "Finger",     portuguese: "Dedo",         x: 21, y: 260, view: "both",  sex: "both",   group: "hand" },
  { id: "nail",       english: "Nail",       portuguese: "Unha",         x: 21, y: 264, view: "front", sex: "both",   group: "hand" },

  // --- LEG ---
  { id: "leg",        english: "Leg",        portuguese: "Perna",        x: 62, y: 255, view: "both",  sex: "both",   group: "leg" },
  { id: "thigh",      english: "Thigh",      portuguese: "Coxa",         x: 62, y: 242, view: "both",  sex: "both",   group: "leg" },
  { id: "knee",       english: "Knee",       portuguese: "Joelho",       x: 61, y: 287, view: "both",  sex: "both",   group: "leg" },
  { id: "shin",       english: "Shin",       portuguese: "Canela",       x: 61, y: 320, view: "front", sex: "both",   group: "leg" },

  // --- FOOT ---
  { id: "ankle",      english: "Ankle",      portuguese: "Tornozelo",    x: 60, y: 363, view: "both",  sex: "both",   group: "foot" },
  { id: "foot",       english: "Foot",       portuguese: "Pé",           x: 59, y: 385, view: "both",  sex: "both",   group: "foot" },
  { id: "toe",        english: "Toe",        portuguese: "Dedo do pé",   x: 66, y: 392, view: "front", sex: "both",   group: "foot" },
  { id: "heel",       english: "Heel",       portuguese: "Calcanhar",    x: 60, y: 392, view: "back",  sex: "both",   group: "foot" },
  { id: "sole",       english: "Sole",       portuguese: "Planta do pé", x: 60, y: 388, view: "back",  sex: "both",   group: "foot" },

  // --- INTERNAL (no hotspot, shown as chips) ---
  { id: "skin",       english: "Skin",           portuguese: "Pele",       x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "bones",      english: "Bones",           portuguese: "Ossos",      x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "muscles",    english: "Muscles",         portuguese: "Músculos",   x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "blood",      english: "Blood",           portuguese: "Sangue",     x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "vein",       english: "Vein",            portuguese: "Veia",       x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "artery",     english: "Artery",          portuguese: "Artéria",    x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "liver",      english: "Liver",           portuguese: "Fígado",     x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "kidneys",    english: "Kidneys",         portuguese: "Rins",       x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "brain",      english: "Brain",           portuguese: "Cérebro",    x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "nerves",     english: "Nerves",          portuguese: "Nervos",     x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "smell",      english: "Sense of smell",  portuguese: "Olfato",     x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "hearing",    english: "Hearing",         portuguese: "Audição",    x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
  { id: "sight",      english: "Sight",           portuguese: "Visão",      x: 0, y: 0, view: "front", sex: "both",   group: "internal" },
];
