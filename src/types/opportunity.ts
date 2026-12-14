export type OpportunityType =
  | "Détection"
  | "Tournoi"
  | "Stage"
  | "Recrutement"
  | "Programme"
  | "Essai";

/**
 * Canonical Database Status for opportunities.
 * Only these values are persisted in the backend database.
 */
export type OpportunityDbStatus = "draft" | "published" | "closed" | "archived";

/**
 * Derived visual UI status displayed to end-users.
 */
export type OpportunityStatus = "Ouverte" | "Terminée" | "Bientôt";

export interface Opportunity {
  id: number;
  slug?: string; // adresse de la page de l'offre (offres réelles)
  type: OpportunityType | string;
  titre: string;
  structure: string;
  verified: boolean;
  sport: string;
  ville: string;
  region: string;
  date: string;
  dateLimite?: string;
  age: string;
  niveau: string;
  places: number | null;
  statut: OpportunityStatus;
  dbStatus?: OpportunityDbStatus;
  postes: string[];
  description: string;
  conditions: string[];
  demo?: boolean;
  source?: string;
  verificationStatus?: "demo" | "unverified" | "pending" | "verified";
}

export interface OpportunityFiltersState {
  sport: string;
  region: string;
  type: string;
  search: string;
}

/**
 * Pure function deriving user-facing status from canonical DB status & deadline.
 * - published + future deadline -> 'Ouverte'
 * - published + deadline <= 3 days -> 'Bientôt'
 * - closed, archived, or past deadline -> 'Terminée'
 */
export function deriveOpportunityUiStatus(
  dbStatus: OpportunityDbStatus | string | undefined,
  deadlineDate?: string,
): OpportunityStatus {
  if (dbStatus === "closed" || dbStatus === "archived") {
    return "Terminée";
  }

  if (deadlineDate) {
    const deadline = new Date(deadlineDate);
    const now = new Date();
    if (!isNaN(deadline.getTime())) {
      if (deadline < now) {
        return "Terminée";
      }
      const diffMs = deadline.getTime() - now.getTime();
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      if (diffDays <= 3 && diffDays >= 0) {
        return "Bientôt";
      }
    }
  }

  return "Ouverte";
}

/**
 * Converts visual UI status into canonical Database status for persistence.
 */
export function toCanonicalOpportunityStatus(
  uiStatus: string | undefined,
): OpportunityDbStatus {
  if (!uiStatus) return "published";
  const lower = uiStatus.toLowerCase().trim();
  if (lower === "terminée" || lower === "terminee" || lower === "closed")
    return "closed";
  if (lower === "archivée" || lower === "archivee" || lower === "archived")
    return "archived";
  if (lower === "brouillon" || lower === "draft") return "draft";
  return "published";
}
