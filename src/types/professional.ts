import { ProfessionalType } from "./user";

export type { ProfessionalType };

export type VerificationStatus = "unverified" | "pending" | "verified";

export interface ProfessionalContact {
  email: string;
  telephone: string;
  adresse?: string;
  siteWeb?: string;
  reseauxSociaux?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface ProfessionalProfile {
  id: number;
  slug: string;
  nom: string;
  prenom?: string;
  type: ProfessionalType | string;
  actorKind: "professional";
  sport: string;
  ville: string;
  region: string;
  logo: string;
  coverImage: string;
  verified: boolean;
  verification_status?: VerificationStatus;
  demo?: boolean;
  source?: string;
  verificationStatus?: "demo" | "unverified" | "pending" | "verified";
  anneeExperience?: number;
  anneeCreation?: number;
  description: string;
  bio?: string;
  specialites?: string[];
  disciplines: string[];
  organizationId?: number;
  contact: ProfessionalContact;
  categoriesAge?: string;
  equipes?: [];
}

export const PROFESSIONAL_TYPE_LABELS: Record<ProfessionalType, string> = {
  coach: "Coach / Entraîneur",
  physical_trainer: "Préparateur physique",
  agent: "Agent / Intermédiaire",
  scout: "Scout / Recruteur",
  recruiter: "Recruteur",
  other: "Autre professionnel",
};
