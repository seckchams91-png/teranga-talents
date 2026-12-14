import { Talent } from '../types/talent';

/**
 * Calcule le score de complétude du profil selon les 10 critères officiels de TERANGA TALENTS.
 */
export function calculateProfileCompletion(talent: Partial<Talent> | null | undefined): number {
  if (!talent) return 0;
  let score = 0;
  if (talent.prenom && talent.nom) score++;
  if (talent.age) score++;
  if (talent.ville) score++;
  if (talent.poste) score++;
  if (talent.club) score++;
  if (talent.division) score++;
  if (talent.taille && talent.poids) score++;
  if (talent.stats && talent.stats.length > 0) score++;
  if (talent.videos && talent.videos.length > 0) score++;
  if (talent.clubs_precedents && talent.clubs_precedents.length > 0) score++;

  return Math.round((score / 10) * 100);
}

/**
 * Règle hasMinimumApplicationData :
 * Vérifie si le profil dispose des 6 informations minimales indispensables pour transmettre une candidature :
 * 1. Prénom
 * 2. Nom
 * 3. Âge
 * 4. Discipline / Sport
 * 5. Poste ou Spécialité
 * 6. Ville ou Région
 */
export function hasMinimumApplicationData(talent: Partial<Talent> | null | undefined): boolean {
  if (!talent) return false;

  const hasPrenom = Boolean(talent.prenom && String(talent.prenom).trim().length > 0);
  const hasNom = Boolean(talent.nom && String(talent.nom).trim().length > 0);
  const hasAge = Boolean(
    talent.age != null &&
    talent.age !== ('' as unknown) &&
    !isNaN(Number(talent.age)) &&
    Number(talent.age) > 0
  );
  const hasSport = Boolean(
    (talent.discipline && String(talent.discipline).trim().length > 0) ||
    (talent.sport && String(talent.sport).trim().length > 0)
  );
  const hasPosition = Boolean(
    (talent.poste && String(talent.poste).trim().length > 0) ||
    (talent.specialite && String(talent.specialite).trim().length > 0)
  );
  const hasLocation = Boolean(
    (talent.ville && String(talent.ville).trim().length > 0) ||
    (talent.region && String(talent.region).trim().length > 0)
  );

  return hasPrenom && hasNom && hasAge && hasSport && hasPosition && hasLocation;
}
