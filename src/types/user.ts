/**
 * Canonical Global User Roles for TERANGA TALENTS.
 * All user roles MUST belong to this canonical set.
 * Specific sub-roles (coach, agent, scout, recruiter) belong to ProfessionalType.
 */
export type UserRole = 'talent' | 'organization' | 'professional' | 'admin';

export type ProfessionalType =
  | 'coach'
  | 'physical_trainer'
  | 'agent'
  | 'scout'
  | 'recruiter'
  | 'other';

export interface UserSession {
  loggedIn: boolean;
  role: UserRole | null;
}

export interface ApplicationSubmission {
  opportunityId: number;
  message?: string;
  submittedAt: string;
}

/**
 * Maps any legacy UI or external role string to the canonical UserRole model.
 */
export function toCanonicalRole(role: string | null | undefined): UserRole {
  if (!role) return 'talent';
  const normalized = role.toLowerCase().trim();
  switch (normalized) {
    case 'joueur':
    case 'athlete':
    case 'sportif':
    case 'talent':
      return 'talent';
    case 'club':
    case 'academie':
    case 'centre':
    case 'structure':
    case 'organization':
      return 'organization';
    case 'agent':
    case 'recruteur':
    case 'recruiter':
    case 'coach':
    case 'scout':
    case 'professional':
      return 'professional';
    case 'admin':
    case 'superadmin':
      return 'admin';
    default:
      return 'talent';
  }
}

/**
 * Derives the ProfessionalType if the user is registering/acting as a professional.
 */
export function toProfessionalType(typeStr: string | null | undefined): ProfessionalType {
  if (!typeStr) return 'other';
  const normalized = typeStr.toLowerCase().trim();
  switch (normalized) {
    case 'coach':
    case 'entraineur':
      return 'coach';
    case 'preparateur':
    case 'preparateur physique':
    case 'physical_trainer':
      return 'physical_trainer';
    case 'agent':
    case 'intermediaire':
      return 'agent';
    case 'scout':
      return 'scout';
    case 'recruteur':
    case 'recruiter':
      return 'recruiter';
    default:
      return 'other';
  }
}
