import { Provenance } from "../types/provenance";

/** Editorial demo content. No person, offer, product or verification is a real claim. */
export interface SportTalent extends Provenance {
  id: number;
  slug: string;
  name: string;
  age: number;
  city: string;
  region: string;
  country: string;
  sex: string;
  sport: string;
  specialty: string;
  club: string;
  level: string;
  panel: number;
  photo?: string;
  height?: number;
  weight?: number;
  verified: boolean;
  bio: string;
  stats: {
    value: string;
    label: string;
  }[];
  video?: {
    url: string;
    title: string;
    poster?: string;
  };
  /** Vidéos approuvées (profils réels) : lecteur YouTube/Vimeo ou fichier envoyé. */
  embeds?: {
    id: string;
    title: string;
    type: string;
    kind: "iframe" | "file";
    src: string;
    poster?: string;
    createdAt?: string;
  }[];
  history: {
    year: string;
    title: string;
    detail: string;
  }[];
  trust: {
    label: string;
    confirmed: boolean;
  }[];
  demo: boolean;
  /** Profil réel : mineur selon la base (aucune messagerie directe). */
  isMinor?: boolean;
  /** Compte de l'auteur (profils réels) : sert à masquer les membres bloqués. */
  userId?: string;
}
export const SPORTS = [
  {
    name: "Football",
    code: "01",
    panel: 0,
    category: "Poste",
    options: ["Ailier droit", "Avant-centre", "Gardien", "Milieu central"],
  },
  {
    name: "Basketball",
    code: "02",
    panel: 3,
    category: "Poste",
    options: ["Meneur", "Arrière", "Ailier", "Pivot"],
  },
  {
    name: "Lutte",
    code: "03",
    panel: 2,
    category: "Catégorie",
    options: ["Poids léger", "Poids moyen", "Poids lourd"],
  },
  {
    name: "Athlétisme",
    code: "04",
    panel: 1,
    category: "Épreuve",
    options: ["100 m / 200 m", "400 m", "800 m", "Saut en longueur"],
  },
  ...[
    "Handball",
    "Volleyball",
    "Judo",
    "Taekwondo",
    "Natation",
    "Tennis",
    "Cyclisme",
    "Parasport",
  ].map((name, i) => ({
    name,
    code: String(i + 5).padStart(2, "0"),
    panel: -1,
    category: "Spécialité",
    options:
      (
        {
          Handball: ["Gardien", "Ailier", "Pivot", "Arrière"],
          Volleyball: ["Passeur", "Central", "Libéro"],
          Judo: ["-60 kg", "-73 kg", "+100 kg"],
          Taekwondo: ["-58 kg", "-68 kg", "+80 kg"],
          Natation: ["50 m nage libre", "100 m nage libre", "200 m brasse"],
          Tennis: ["Simple", "Double"],
          Cyclisme: ["Route", "Piste", "VTT"],
          Parasport: ["Athlétisme", "Basket fauteuil", "Natation"],
        } as Record<string, string[]>
      )[name] || [],
  })),
];
export const ACTORS = [
  {
    name: "Athlètes",
    number: "01",
    title: "Montre ce que tu sais faire.",
    text: "Un profil, tes performances, ton histoire. Donne à ton talent la place qu’il mérite.",
    cta: "Créer mon passeport sportif",
    to: "/inscription?role=talent",
  },
  {
    name: "Clubs & Académies",
    number: "02",
    title: "Formez la prochaine génération.",
    text: "Présentez votre structure, partagez vos besoins et découvrez les talents de demain.",
    cta: "Découvrir les structures",
    to: "/structures",
  },
  {
    name: "Scouts & Recruteurs",
    number: "03",
    title: "Le bon talent. Le bon terrain.",
    text: "Filtrez par discipline, comparez les parcours et construisez vos listes de talents.",
    cta: "Explorer les talents",
    to: "/talents",
  },
  {
    name: "Agents",
    number: "04",
    title: "Accompagnez les ambitions.",
    text: "Découvrez les profils et préparez des échanges respectueux du parcours de chacun.",
    cta: "Créer un profil professionnel",
    to: "/inscription?role=professional",
  },
  {
    name: "Coachs",
    number: "05",
    title: "Faites progresser les talents.",
    text: "Présentez votre expertise et vos services à celles et ceux qui veulent aller plus loin.",
    cta: "Rejoindre le réseau",
    to: "/inscription?role=professional",
  },
  {
    name: "Fédérations",
    number: "06",
    title: "Un sport mieux connecté.",
    text: "Un espace pour présenter les disciplines, les programmes et les initiatives sportives.",
    cta: "Référencer une structure",
    to: "/inscription?role=organization",
  },
  {
    name: "Partenaires",
    number: "07",
    title: "Équipez les ambitions.",
    text: "Boutiques, marques, associations et prestataires : prenez votre place dans le sport.",
    cta: "Devenir partenaire",
    to: "/partenaires",
  },
];
