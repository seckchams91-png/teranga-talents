import { supabase, isSupabaseConfigured } from "../lib/supabase";

export interface Lookup {
  id: string;
  name: string;
}

// Référentiels lus depuis la base (source unique de vérité pour les clés
// étrangères de talent_profiles). Cache mémoire : ces tables changent rarement.
const cache: {
  sports?: Lookup[];
  regions?: Lookup[];
  allPositions?: Lookup[];
  positions: Record<string, Lookup[]>;
} = { positions: {} };

async function select(table: string, extra?: (q: any) => any): Promise<Lookup[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  let query = (supabase as any).from(table).select("id, name").order("name");
  if (extra) query = extra(query);
  const { data, error } = await query;
  if (error || !data) return [];
  return data as Lookup[];
}

export const lookupService = {
  async getSports(): Promise<Lookup[]> {
    if (!cache.sports) cache.sports = await select("sports");
    return cache.sports;
  },

  async getRegions(): Promise<Lookup[]> {
    if (!cache.regions) cache.regions = await select("regions");
    return cache.regions;
  },

  async getAllPositions(): Promise<Lookup[]> {
    if (!cache.allPositions)
      cache.allPositions = await select("positions_specialties");
    return cache.allPositions;
  },

  async getPositions(sportId: string): Promise<Lookup[]> {
    if (!sportId) return [];
    if (!cache.positions[sportId]) {
      cache.positions[sportId] = await select("positions_specialties", (q) =>
        q.eq("sport_id", sportId),
      );
    }
    return cache.positions[sportId];
  },
};
