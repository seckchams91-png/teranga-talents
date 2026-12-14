import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Organization } from '../types/organization';
import { ProfessionalProfile } from '../types/professional';
import { EcosystemActor } from '../types/ecosystem';
import { ORGANIZATIONS, PROFESSIONALS } from '../data/organizations';

let memoryOrganizations: Organization[] = [...ORGANIZATIONS];
let memoryProfessionals: ProfessionalProfile[] = [...PROFESSIONALS];

export const organizationService = {
  async getOrganizations(): Promise<Organization[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await (supabase as any)
          .from('organizations')
          .select('*')
          .order('verification_status', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((item: any) => {
            const isVerified = item.verification_status === 'verified';
            return {
              id: item.id,
              slug: item.slug,
              nom: item.name,
              type: item.organization_type || item.type,
              ville: item.city,
              region: item.region_id || 'Dakar',
              sport: item.sport_id || 'Football',
              logo: item.logo_url || '',
              coverImage: item.cover_url || item.banner_url || '',
              verified: isVerified,
              verification_status: item.verification_status || 'unverified',
              isVerified,
              demo: Boolean(item.is_demo),
              anneeCreation: item.founded_year || 2020,
              description: item.description || '',
              mission: item.mission || '',
              disciplines: ['Football à 11'],
              categoriesAge: 'U17 - U20',
              infrastructures: [],
              equipes: [],
              contact: {
                email: item.professional_email || '',
                telephone: item.professional_phone || '',
                adresse: item.address_public || item.city || 'Dakar',
                siteWeb: item.website_url || undefined,
              },
              actorKind: 'organization' as const,
            };
          });
        }
      } catch (err) {
        console.warn('[organizationService.getOrganizations] Error:', err);
      }
    }
    return memoryOrganizations;
  },

  async getProfessionals(): Promise<ProfessionalProfile[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await (supabase as any)
          .from('professional_profiles')
          .select(`
            *,
            profiles:user_id (first_name, last_name, avatar_url)
          `)
          .order('verification_status', { ascending: false });

        if (!error && data && data.length > 0) {
          return data.map((item: any) => {
            const isVerified = item.verification_status === 'verified';
            const fName = item.profiles?.first_name || '';
            const lName = item.profiles?.last_name || '';
            const fullName = `${fName} ${lName}`.trim() || item.slug;

            return {
              id: item.id,
              slug: item.slug,
              nom: fullName,
              type: item.professional_type,
              sport: item.sport_id || 'Football',
              ville: item.city || 'Dakar',
              region: item.region_id || 'Dakar',
              logo: item.profiles?.avatar_url || '',
              coverImage: '',
              verified: isVerified,
              verification_status: item.verification_status || 'unverified',
              isVerified,
              demo: Boolean(item.is_demo),
              description: item.bio || '',
              disciplines: [item.sport_id || 'Football'],
              contact: {
                email: '',
                telephone: '',
                siteWeb: undefined,
              },
              actorKind: 'professional' as const,
            };
          });
        }
      } catch (err) {
        console.warn('[organizationService.getProfessionals] Error:', err);
      }
    }
    return memoryProfessionals;
  },

  async getEcosystemActors(): Promise<EcosystemActor[]> {
    const [orgs, pros] = await Promise.all([
      this.getOrganizations(),
      this.getProfessionals(),
    ]);
    return [...orgs, ...pros];
  },

  async getActorBySlug(slug: string): Promise<EcosystemActor | null> {
    const actors = await this.getEcosystemActors();
    return actors.find((a) => a.slug === slug) || null;
  },

  async getOrganizationBySlug(slug: string): Promise<Organization | null> {
    const orgs = await this.getOrganizations();
    return orgs.find((o) => o.slug === slug) || null;
  },

  /**
   * Update organization profile.
   * Prevents self-verification (verification_status is never escalated by client).
   */
  async updateOrganization(slug: string, patch: Partial<Organization>): Promise<Organization | null> {
    if (isSupabaseConfigured && supabase) {
      try {
        const payload: Record<string, any> = {};
        if (patch.nom) payload.name = patch.nom;
        if (patch.description) payload.description = patch.description;
        if (patch.ville) payload.city = patch.ville;
        if (patch.logo) payload.logo_url = patch.logo;
        if (patch.coverImage) payload.cover_url = patch.coverImage;
        if (patch.contact?.email) payload.professional_email = patch.contact.email;
        if (patch.contact?.telephone) payload.professional_phone = patch.contact.telephone;

        // Note: verification_status is explicitly excluded to prevent self-verification.

        await (supabase as any).from('organizations').update(payload).eq('slug', slug);
      } catch (err) {
        console.warn('[organizationService.updateOrganization] Error:', err);
      }
    }

    const index = memoryOrganizations.findIndex((o) => o.slug === slug);
    if (index !== -1) {
      memoryOrganizations[index] = {
        ...memoryOrganizations[index],
        ...patch,
        contact: {
          ...memoryOrganizations[index].contact,
          ...(patch.contact || {}),
        },
      };
      return memoryOrganizations[index];
    }
    return null;
  },
};
