import { LessonGroup } from "@/types";
import { aboutMeGroups } from "./about-me";
import { generalPurposeGroups } from "./general-purpose";
import { movementTrainingGroups } from "./movement-training";
import { dailyLifeGroups } from "./daily-life";
import { bodyPartsGroups } from "./body-parts";
import { cafesGroups } from "./cafes";
import { datingGroups } from "./dating";
import { runningGroups } from "./running";
import { healthGroups } from "./health";
import { workGroups } from "./work";
import { travelGroups } from "./travel";
import { yogaGroups } from "./yoga";
import { socialGroups } from "./social";

// As new units are filled in, import and spread them here.
export const allGroups: LessonGroup[] = [
  ...aboutMeGroups,
  ...generalPurposeGroups,
  ...movementTrainingGroups,
  ...dailyLifeGroups,
  ...bodyPartsGroups,
  ...cafesGroups,
  ...datingGroups,
  ...runningGroups,
  ...healthGroups,
  ...workGroups,
  ...travelGroups,
  ...yogaGroups,
  ...socialGroups,
];

export function getGroupsByUnit(unitId: string): LessonGroup[] {
  return allGroups.filter((g) => g.unitId === unitId);
}

export function getGroupById(id: string): LessonGroup | undefined {
  return allGroups.find((g) => g.id === id);
}
