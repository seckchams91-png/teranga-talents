import { Organization } from './organization';
import { ProfessionalProfile } from './professional';

export type EcosystemActor = (Organization & { actorKind?: 'organization' }) | ProfessionalProfile;

export function isOrganization(actor: EcosystemActor): actor is Organization & { actorKind?: 'organization' } {
  return !('actorKind' in actor) || actor.actorKind === 'organization' || 'infrastructures' in actor;
}

export function isProfessional(actor: EcosystemActor): actor is ProfessionalProfile {
  return 'actorKind' in actor && actor.actorKind === 'professional';
}
