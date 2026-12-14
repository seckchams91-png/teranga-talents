import { OrganizationFiltersState, OrganizationSort } from '../types/organization';
import { Opportunity } from '../types/opportunity';
import { Talent } from '../types/talent';
import { EcosystemActor, isOrganization } from '../types/ecosystem';

/**
 * Returns active opportunities linked to an ecosystem actor (primarily organizations).
 */
export function getOrganizationActiveOpportunities(
  actor: EcosystemActor,
  opportunities: Opportunity[]
): Opportunity[] {
  const actorName = actor.nom.toLowerCase();
  const actorSlug = actor.slug.toLowerCase();
  const actorVille = actor.ville.toLowerCase();

  return opportunities.filter((opp) => {
    if (opp.statut !== 'Ouverte') return false;
    const oppStruct = opp.structure.toLowerCase();
    return (
      oppStruct.includes(actorName) ||
      actorName.includes(oppStruct) ||
      (actorSlug.includes('teranga') && oppStruct.includes('teranga')) ||
      (opp.ville.toLowerCase() === actorVille && oppStruct.includes('démonstration'))
    );
  });
}

/**
 * Returns talents associated with an ecosystem actor.
 */
export function getOrganizationAssociatedTalents(
  actor: EcosystemActor,
  talents: Talent[]
): Talent[] {
  const actorName = actor.nom.toLowerCase();
  const actorVille = actor.ville.toLowerCase();

  return talents.filter((t) => {
    const matchClub =
      actorName.includes(t.club.toLowerCase()) ||
      t.club.toLowerCase().includes(actorName);
    const matchVille = t.ville.toLowerCase() === actorVille;
    return matchClub || (actor.slug.includes('teranga') && matchVille);
  });
}

/**
 * Maps tab category to actor types (Organization or Professional).
 */
export function matchesCategory(actor: EcosystemActor, category: string): boolean {
  if (!category || category === 'all' || category === 'TOUTES') return true;

  const type = actor.type.toLowerCase();
  const cat = category.toLowerCase();

  if (cat === 'académies' || cat === 'académie') {
    return isOrganization(actor) && type.includes('académie');
  }
  if (cat === 'clubs' || cat === 'club') {
    return isOrganization(actor) && type.includes('club');
  }
  if (cat === 'centres de formation' || cat === 'centre de formation') {
    return isOrganization(actor) && type.includes('centre de formation');
  }
  if (cat === 'coachs' || cat === 'coach' || cat === 'coach / préparateur') {
    return type.includes('coach') || type.includes('préparateur');
  }
  if (cat === 'agents & recruteurs' || cat === 'agent' || cat === 'agent / recruteur') {
    return type.includes('agent') || type.includes('recruteur') || type.includes('scout');
  }
  if (cat === 'complexes sportifs' || cat === 'complexe sportif') {
    return isOrganization(actor) && (type.includes('complexe') || type.includes('stade'));
  }
  if (cat === 'organisateurs' || cat === 'organisateur d’événements' || cat === 'organisateur') {
    return (
      type.includes('organisateur') ||
      type.includes('événement') ||
      type.includes('ligue') ||
      type.includes('fédération')
    );
  }

  return type.includes(cat);
}

/**
 * Checks if an ecosystem actor matches active filters.
 */
export function matchesFilters(
  actor: EcosystemActor,
  filters: OrganizationFiltersState,
  opportunities: Opportunity[],
  talents: Talent[]
): boolean {
  // 1. Category Tab
  if (!matchesCategory(actor, filters.category)) {
    return false;
  }

  // 2. Search query (nom, prenom, ville, région, sport, disciplines, description, bio)
  if (filters.search && filters.search.trim() !== '') {
    const q = filters.search.trim().toLowerCase();
    const matchName = actor.nom.toLowerCase().includes(q);
    const matchPrenom = 'prenom' in actor && actor.prenom ? actor.prenom.toLowerCase().includes(q) : false;
    const matchCity = actor.ville.toLowerCase().includes(q);
    const matchRegion = actor.region.toLowerCase().includes(q);
    const matchSport = actor.sport.toLowerCase().includes(q);
    const matchType = actor.type.toLowerCase().includes(q);
    const matchDisc = actor.disciplines.some((d) => d.toLowerCase().includes(q));
    const matchDesc = actor.description.toLowerCase().includes(q);
    const matchBio = 'bio' in actor && actor.bio ? actor.bio.toLowerCase().includes(q) : false;

    if (!matchName && !matchPrenom && !matchCity && !matchRegion && !matchSport && !matchType && !matchDisc && !matchDesc && !matchBio) {
      return false;
    }
  }

  // 3. Sport
  if (filters.sport && filters.sport !== 'all') {
    const matchSport =
      actor.sport.toLowerCase() === filters.sport.toLowerCase() ||
      actor.disciplines.some((d) => d.toLowerCase() === filters.sport.toLowerCase());
    if (!matchSport) return false;
  }

  // 4. Region
  if (filters.region && filters.region !== 'all') {
    if (actor.region.toLowerCase() !== filters.region.toLowerCase()) {
      return false;
    }
  }

  // 5. Ville
  if (filters.ville && filters.ville.trim() !== '') {
    if (!actor.ville.toLowerCase().includes(filters.ville.trim().toLowerCase())) {
      return false;
    }
  }

  // 6. Catégorie d'âge
  if (filters.categorieAge && filters.categorieAge !== 'all') {
    const equipes = 'equipes' in actor && Array.isArray(actor.equipes) ? actor.equipes : [];
    const hasTeam = equipes.some(
      (e) => e.categorie.toLowerCase() === filters.categorieAge.toLowerCase()
    );
    const hasSpan = (actor.categoriesAge || '')
      .toLowerCase()
      .includes(filters.categorieAge.toLowerCase());
    if (!hasTeam && !hasSpan) return false;
  }

  // 7. Verified only
  if (filters.verifiedOnly && !actor.verified) {
    return false;
  }

  // 8. With active opportunities only
  if (filters.withOpportunitiesOnly) {
    const activeOpps = getOrganizationActiveOpportunities(actor, opportunities);
    if (activeOpps.length === 0) return false;
  }

  // 9. With talents only
  if (filters.withTalentsOnly) {
    const associatedTalents = getOrganizationAssociatedTalents(actor, talents);
    if (associatedTalents.length === 0) return false;
  }

  return true;
}

/**
 * Sort ecosystem actors by selected strategy.
 */
export function sortOrganizations(
  actors: EcosystemActor[],
  sortBy: OrganizationSort,
  opportunities: Opportunity[],
  talents: Talent[]
): EcosystemActor[] {
  return [...actors].sort((a, b) => {
    const aActiveOpps = getOrganizationActiveOpportunities(a, opportunities).length;
    const bActiveOpps = getOrganizationActiveOpportunities(b, opportunities).length;
    const aTalents = getOrganizationAssociatedTalents(a, talents).length;
    const bTalents = getOrganizationAssociatedTalents(b, talents).length;

    switch (sortBy) {
      case 'recent':
        return (b.anneeCreation || 0) - (a.anneeCreation || 0);

      case 'actif':
        const aActivity = aActiveOpps * 2 + aTalents;
        const bActivity = bActiveOpps * 2 + bTalents;
        return bActivity - aActivity;

      case 'verifie':
        if (a.verified === b.verified) {
          return a.nom.localeCompare(b.nom);
        }
        return a.verified ? -1 : 1;

      case 'pertinence':
      default:
        if (a.verified !== b.verified) return a.verified ? -1 : 1;
        if (aActiveOpps !== bActiveOpps) return bActiveOpps - aActiveOpps;
        if (aTalents !== bTalents) return bTalents - aTalents;
        return (b.anneeCreation || 0) - (a.anneeCreation || 0);
    }
  });
}
