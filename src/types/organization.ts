export type OrganizationType =
  | "Académie"
  | "Club professionnel"
  | "Club amateur"
  | "Centre de formation"
  | "École sportive"
  | "École de football"
  | "Association"
  | "Complexe sportif"
  | "Organisateur d’événements"
  | "Fédération / Ligue"
  | string;

export interface OrganizationFacility {
  id: string;
  nom: string;
  type: string;
  description: string;
  caracteristiques: string[];
  photo?: string;
}

export interface OrganizationTeam {
  id: string;
  categorie: string; // 'U13' | 'U15' | 'U17' | 'U20' | 'Senior' | 'Féminin'
  entraineur: string;
  niveau: string;
  competition: string;
  effectif: number;
}

export interface OrganizationContact {
  email: string;
  telephone: string;
  adresse: string;
  siteWeb?: string;
  reseauxSociaux?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    youtube?: string;
  };
}

export interface Organization {
  id: number;
  slug: string;
  nom: string;
  type: OrganizationType;
  actorKind?: "organization";
  sport: string;
  ville: string;
  region: string;
  logo: string;
  coverImage: string;
  verified: boolean;
  verification_status?: "unverified" | "pending" | "verified";
  isVerified?: boolean;
  demo?: boolean;
  source?: string;
  verificationStatus?: "demo" | "unverified" | "pending" | "verified";
  anneeCreation: number;
  description: string;
  mission: string;
  historique?: string;
  disciplines: string[];
  categoriesAge: string;
  infrastructures: OrganizationFacility[];
  equipes: OrganizationTeam[];
  contact: OrganizationContact;
  statsRecrutement?: {
    opportunitesPubliees: number;
    talentsPlaces: number;
    tauxReponse: string;
  };
}

export type OrganizationSort = "pertinence" | "recent" | "actif" | "verifie";

export interface OrganizationFiltersState {
  category: string;
  sport: string;
  region: string;
  ville: string;
  categorieAge: string;
  verifiedOnly: boolean;
  withOpportunitiesOnly: boolean;
  withTalentsOnly: boolean;
  search: string;
  sortBy: OrganizationSort;
}
