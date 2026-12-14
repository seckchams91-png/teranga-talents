export type TalentStatus = 'Sous contrat' | 'Agent libre' | 'Recherche un agent';
export type DominantFoot = 'Droit' | 'Gauche' | 'Ambidextre';

export interface TalentVideo {
  id: number;
  titre: string;
  url: string;
  thumb: string;
  vues: number;
  date: string;
}

export interface SeasonStats {
  saison: string;
  buts: number;
  passes: number;
  matchs: number;
  club: string;
}

export interface ClubHistory {
  club: string;
  saisons: string;
  buts: number;
  matchs: number;
}

export interface Talent {
  id: number;
  slug?: string; // adresse du passeport public (profils réels)
  role: 'joueur';
  prenom: string;
  nom: string;
  age: number;
  date_of_birth?: string;
  nationalite: string;
  double_nat?: string;
  ville: string;
  region?: string;
  taille: number;
  poids: number;
  pied: DominantFoot;
  poste: string;
  specialite?: string;
  postes_secondaires: string[];
  mineur: boolean;
  club: string;
  division: string;
  statut: TalentStatus;
  discipline: string;
  sport?: string;
  photo: string;
  verified: boolean;
  verification_status?: 'unverified' | 'pending' | 'verified';
  isVerified?: boolean;
  duree_video?: string;
  bio?: string;
  stats: SeasonStats[];
  videos: TalentVideo[];
  clubs_precedents: ClubHistory[];
}

export interface TalentFiltersState {
  age: string;
  poste: string;
  pied: string;
  region: string;
  statut: string;
  withVideo: boolean;
  verified: boolean;
  search: string;
}
