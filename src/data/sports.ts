import { SportOption } from "../types/common";

export const SPORTS_LIST: SportOption[] = [
  { label: "Football", active: true },
  { label: "Basketball", active: true },
  { label: "Lutte", active: true },
  { label: "Athlétisme", active: true },
  ...[
    "Handball",
    "Volleyball",
    "Judo",
    "Taekwondo",
    "Natation",
    "Tennis",
    "Cyclisme",
    "Parasport",
  ].map((label) => ({ label, active: true })),
];

export const POSITIONS = [
  "Gardien",
  "Défenseur central",
  "Latéral droit",
  "Latéral gauche",
  "Milieu défensif",
  "Milieu central",
  "Milieu offensif",
  "Ailier droit",
  "Ailier gauche",
  "Avant-centre",
  "Attaquant",
];

export const DIVISIONS = [
  "Ligue 1 Sénégal",
  "Ligue 2 Sénégal",
  "Division Régionale",
  "Navétanes",
  "Amateur",
  "Académie / Formation",
  "Semi-pro",
  "Pro étranger",
];

export const CITIES = [
  "Dakar",
  "Thiès",
  "Saint-Louis",
  "Kaolack",
  "Ziguinchor",
  "Diourbel",
  "Fatick",
  "Kaffrine",
  "Kédougou",
  "Kolda",
  "Louga",
  "Matam",
  "Sédhiou",
  "Tambacounda",
];

export const NATIONALITIES = [
  "Sénégalaise",
  "Française",
  "Italienne",
  "Espagnole",
  "Portugaise",
  "Belge",
  "Néerlandaise",
  "Guinéenne",
  "Ivoirienne",
  "Malienne",
  "Camerounaise",
  "Marocaine",
  "Autre",
];
