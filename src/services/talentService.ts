import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Talent, TalentFiltersState } from '../types/talent';
import { INITIAL_TALENTS } from '../data/talents';
import { isMinor, calculateAge } from '../utils/ageHelpers';

let memoryTalents: Talent[] = [...INITIAL_TALENTS];

export const talentService = {
  /**
   * Fetch public talent profiles with optional filtering.
   * STRICT: Never queries talent_private_contacts in public discovery.
   * Minor status and age are derived solely from date_of_birth.
   */
  async getTalents(filters?: Partial<TalentFiltersState>): Promise<Talent[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = (supabase as any)
          .from('talent_profiles')
          .select(`
            id,
            user_id,
            slug,
            date_of_birth,
            gender,
            sport_id,
            discipline_id,
            primary_position_id,
            secondary_positions,
            region_id,
            city,
            dominant_side,
            height_cm,
            weight_kg,
            bio,
            availability_status,
            verification_status,
            talent_career_entries (
              club_name,
              seasons,
              goals_scored,
              matches_played
            ),
            talent_season_stats (
              season_label,
              club_name,
              matches_played,
              goals_scored,
              assists
            ),
            talent_videos (
              id,
              title,
              video_url,
              thumbnail_url,
              views_count,
              published_at
            ),
            profiles:user_id (
              first_name,
              last_name,
              avatar_url
            )
          `);

        if (filters?.poste && filters.poste !== 'Tous les postes') {
          query = query.eq('primary_position_id', filters.poste);
        }
        if (filters?.pied && filters.pied !== 'Tous les pieds') {
          query = query.eq('dominant_side', filters.pied);
        }
        if (filters?.verified) {
          query = query.eq('verification_status', 'verified');
        }

        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          return data.map((item: any) => {
            const dob = item.date_of_birth;
            const age = calculateAge(dob, 18);
            const minor = isMinor(dob);
            const isVerified = item.verification_status === 'verified';
            const fName = item.profiles?.first_name || 'Talent';
            const lName = item.profiles?.last_name || '';

            return {
              id: item.id,
              role: 'joueur',
              prenom: fName,
              nom: lName,
              age,
              date_of_birth: dob,
              nationalite: 'Sénégalaise',
              double_nat: undefined,
              ville: item.city || 'Dakar',
              taille: item.height_cm ? Math.round(Number(item.height_cm)) : 175,
              poids: item.weight_kg ? Math.round(Number(item.weight_kg)) : 70,
              pied: item.dominant_side || 'Droit',
              poste: item.primary_position_id || 'Avant-centre',
              specialite: undefined,
              postes_secondaires: item.secondary_positions || [],
              mineur: minor,
              club: 'Sans club',
              division: '',
              statut: item.availability_status || 'Agent libre',
              discipline: item.discipline_id || 'Football',
              sport: item.sport_id || 'Football',
              photo: item.profiles?.avatar_url || '',
              verified: isVerified,
              verification_status: item.verification_status || 'unverified',
              isVerified,
              duree_video: undefined,
              bio: item.bio || undefined,
              stats: (item.talent_season_stats || []).map((s: any) => ({
                saison: s.season_label,
                buts: s.goals_scored,
                passes: s.assists,
                matchs: s.matches_played,
                club: s.club_name,
              })),
              videos: (item.talent_videos || []).map((v: any) => ({
                id: v.id,
                titre: v.title,
                url: v.video_url,
                thumb: v.thumbnail_url,
                vues: v.views_count,
                date: v.published_at,
              })),
              clubs_precedents: (item.talent_career_entries || []).map((c: any) => ({
                club: c.club_name,
                saisons: c.seasons,
                buts: c.goals_scored,
                matchs: c.matches_played,
              })),
            } as Talent;
          });
        }
      } catch (err) {
        console.warn('[talentService.getTalents] Error:', err);
      }
    }

    let result = [...memoryTalents];
    if (filters) {
      if (filters.poste && filters.poste !== 'Tous les postes') {
        result = result.filter((t) => t.poste === filters.poste);
      }
      if (filters.pied && filters.pied !== 'Tous les pieds') {
        result = result.filter((t) => t.pied === filters.pied);
      }
      if (filters.statut && filters.statut !== 'Tous les statuts') {
        result = result.filter((t) => t.statut === filters.statut);
      }
      if (filters.region && filters.region !== 'Toutes les régions') {
        result = result.filter((t) => (t.region || t.ville) === filters.region);
      }
      if (filters.verified) {
        result = result.filter((t) => t.verified);
      }
      if (filters.withVideo) {
        result = result.filter((t) => t.videos && t.videos.length > 0);
      }
      if (filters.search && filters.search.trim()) {
        const q = filters.search.toLowerCase();
        result = result.filter(
          (t) =>
            t.prenom.toLowerCase().includes(q) ||
            t.nom.toLowerCase().includes(q) ||
            t.club.toLowerCase().includes(q) ||
            t.ville.toLowerCase().includes(q) ||
            t.poste.toLowerCase().includes(q)
        );
      }
    }
    return result;
  },

  /**
   * Fetch single talent by ID or slug.
   * Minor status and age are derived solely from date_of_birth.
   */
  async getTalentById(id: number | string): Promise<Talent | null> {
    const numericId = Number(id);
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await (supabase as any)
          .from('talent_profiles')
          .select(`
            *,
            talent_career_entries (*),
            talent_season_stats (*),
            talent_videos (*),
            profiles:user_id (first_name, last_name, avatar_url)
          `)
          .or(`id.eq.${id},slug.eq.${id}`)
          .single();

        if (!error && data) {
          const dob = data.date_of_birth;
          const age = calculateAge(dob, 18);
          const minor = isMinor(dob);
          const isVerified = data.verification_status === 'verified';

          return {
            id: typeof data.id === 'number' ? data.id : numericId || 1,
            role: 'joueur',
            prenom: data.profiles?.first_name || 'Talent',
            nom: data.profiles?.last_name || '',
            age,
            date_of_birth: dob,
            nationalite: 'Sénégalaise',
            double_nat: undefined,
            ville: data.city || 'Dakar',
            taille: data.height_cm ? Math.round(Number(data.height_cm)) : 175,
            poids: data.weight_kg ? Math.round(Number(data.weight_kg)) : 70,
            pied: data.dominant_side || 'Droit',
            poste: data.primary_position_id || 'Avant-centre',
            specialite: undefined,
            postes_secondaires: data.secondary_positions || [],
            mineur: minor,
            club: 'Sans club',
            division: '',
            statut: data.availability_status || 'Agent libre',
            discipline: data.discipline_id || 'Football',
            sport: data.sport_id || 'Football',
            photo: data.profiles?.avatar_url || '',
            verified: isVerified,
            verification_status: data.verification_status || 'unverified',
            isVerified,
            duree_video: undefined,
            bio: data.bio || undefined,
            stats: (data.talent_season_stats || []).map((s: any) => ({
              saison: s.season_label,
              buts: s.goals_scored,
              passes: s.assists,
              matchs: s.matches_played,
              club: s.club_name,
            })),
            videos: (data.talent_videos || []).map((v: any) => ({
              id: v.id,
              titre: v.title,
              url: v.video_url,
              thumb: v.thumbnail_url,
              vues: v.views_count,
              date: v.published_at,
            })),
            clubs_precedents: (data.talent_career_entries || []).map((c: any) => ({
              club: c.club_name,
              saisons: c.seasons,
              buts: c.goals_scored,
              matchs: c.matches_played,
            })),
          } as Talent;
        }
      } catch (err) {
        console.warn('[talentService.getTalentById] Error:', err);
      }
    }

    const found = memoryTalents.find((t) => t.id === numericId);
    return found || null;
  },

  /**
   * Update talent profile.
   * date_of_birth updates recalculate minor status automatically.
   * Prevents self-verification (verification_status is never escalated by client).
   */
  async updateTalent(id: number | string, patch: Partial<Talent>): Promise<Talent> {
    const numericId = Number(id);
    if (isSupabaseConfigured && supabase) {
      try {
        const updatePayload: Record<string, any> = {};
        if (patch.ville !== undefined) updatePayload.city = patch.ville;
        if (patch.taille !== undefined) updatePayload.height_cm = patch.taille;
        if (patch.poids !== undefined) updatePayload.weight_kg = patch.poids;
        if (patch.pied !== undefined) updatePayload.dominant_side = patch.pied;
        if (patch.poste !== undefined) updatePayload.primary_position_id = patch.poste;
        if (patch.postes_secondaires !== undefined) updatePayload.secondary_positions = patch.postes_secondaires;
        if (patch.statut !== undefined) updatePayload.availability_status = patch.statut;
        if (patch.bio !== undefined) updatePayload.bio = patch.bio;
        if (patch.date_of_birth !== undefined) updatePayload.date_of_birth = patch.date_of_birth;

        // Note: verification_status is never updated here to prevent self-verification.

        await (supabase as any).from('talent_profiles').update(updatePayload).eq('id', id);
      } catch (err) {
        console.warn('[talentService.updateTalent] Error:', err);
      }
    }

    const index = memoryTalents.findIndex((t) => t.id === numericId);
    if (index !== -1) {
      const updatedDob = patch.date_of_birth || memoryTalents[index].date_of_birth;
      const derivedMinor = updatedDob ? isMinor(updatedDob) : memoryTalents[index].mineur;
      const derivedAge = updatedDob ? calculateAge(updatedDob, memoryTalents[index].age) : memoryTalents[index].age;

      memoryTalents[index] = {
        ...memoryTalents[index],
        ...patch,
        age: derivedAge,
        mineur: derivedMinor,
      };
      return memoryTalents[index];
    }
    return { ...memoryTalents[0], ...patch, id: numericId };
  },
};
