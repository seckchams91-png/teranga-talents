import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CandidateApplication, ApplicationStatus } from '../types/application';
import { INITIAL_APPLICATIONS } from '../data/organizations';

let memoryApplications: CandidateApplication[] = [...INITIAL_APPLICATIONS];

export const applicationService = {
  async getApplications(filters?: { opportunityId?: number; talentId?: number }): Promise<CandidateApplication[]> {
    if (isSupabaseConfigured && supabase) {
      try {
        let query = (supabase as any).from('applications').select('*');
        if (filters?.opportunityId) {
          query = query.eq('opportunity_id', filters.opportunityId);
        }
        if (filters?.talentId) {
          query = query.eq('talent_id', filters.talentId);
        }

        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          return data.map((item: any) => ({
            id: String(item.id),
            opportunityId: item.opportunity_id,
            talentId: item.talent_id,
            dateSoumission: item.submitted_at ? item.submitted_at.substring(0, 10) : '2026-03-01',
            statut: item.status as ApplicationStatus,
            messageCandidat: item.candidate_message || undefined,
            notesInternes: undefined,
            shortlistIds: [],
          }));
        }
      } catch (err) {
        console.warn('[applicationService.getApplications] Error:', err);
      }
    }

    let result = [...memoryApplications];
    if (filters?.opportunityId) {
      result = result.filter((a) => a.opportunityId === filters.opportunityId);
    }
    if (filters?.talentId) {
      result = result.filter((a) => a.talentId === filters.talentId);
    }
    return result;
  },

  async submitApplication(params: {
    opportunityId: number;
    talentId: number;
    messageCandidat?: string;
  }): Promise<CandidateApplication> {
    const today = new Date().toISOString().substring(0, 10);
    const newApp: CandidateApplication = {
      id: 'app_' + Date.now(),
      opportunityId: params.opportunityId,
      talentId: params.talentId,
      dateSoumission: today,
      statut: 'Nouvelle',
      messageCandidat: params.messageCandidat,
      shortlistIds: [],
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await (supabase as any)
          .from('applications')
          .insert({
            opportunity_id: params.opportunityId,
            talent_id: params.talentId,
            candidate_message: params.messageCandidat || null,
            status: 'Nouvelle',
          })
          .select()
          .single();

        if (error) {
          console.warn('[applicationService.submitApplication] Supabase error:', error.message);
        } else if (data) {
          newApp.id = String(data.id);
        }
      } catch (err) {
        console.warn('[applicationService.submitApplication] Error:', err);
      }
    }

    const exists = memoryApplications.find(
      (a) => a.opportunityId === params.opportunityId && a.talentId === params.talentId
    );
    if (!exists) {
      memoryApplications.unshift(newApp);
    }
    return exists || newApp;
  },

  async updateApplicationStatus(id: string, newStatus: ApplicationStatus): Promise<CandidateApplication> {
    const numericId = Number(id);
    if (isSupabaseConfigured && supabase && !isNaN(numericId)) {
      try {
        await (supabase as any)
          .from('applications')
          .update({ status: newStatus })
          .eq('id', numericId);
      } catch (err) {
        console.warn('[applicationService.updateApplicationStatus] Error:', err);
      }
    }

    const index = memoryApplications.findIndex((a) => a.id === id);
    if (index !== -1) {
      memoryApplications[index] = { ...memoryApplications[index], statut: newStatus };
      return memoryApplications[index];
    }
    return memoryApplications[0];
  },

  async updateApplicationNotes(id: string, notes: string): Promise<CandidateApplication> {
    const numericId = Number(id);
    if (isSupabaseConfigured && supabase && !isNaN(numericId)) {
      try {
        const { data: userResp } = await supabase.auth.getUser();
        if (userResp?.user?.id) {
          await (supabase as any)
            .from('application_notes')
            .insert({
              application_id: numericId,
              author_user_id: userResp.user.id,
              note: notes,
            });
        }
      } catch (err) {
        console.warn('[applicationService.updateApplicationNotes] Error:', err);
      }
    }

    const index = memoryApplications.findIndex((a) => a.id === id);
    if (index !== -1) {
      memoryApplications[index] = { ...memoryApplications[index], notesInternes: notes };
      return memoryApplications[index];
    }
    return memoryApplications[0];
  },

  async toggleShortlist(applicationId: string, shortlistId: string): Promise<CandidateApplication> {
    const index = memoryApplications.findIndex((a) => a.id === applicationId);
    if (index !== -1) {
      const currentShortlists = memoryApplications[index].shortlistIds || [];
      const updatedShortlists = currentShortlists.includes(shortlistId)
        ? currentShortlists.filter((id) => id !== shortlistId)
        : [...currentShortlists, shortlistId];

      memoryApplications[index] = {
        ...memoryApplications[index],
        shortlistIds: updatedShortlists,
      };
      return memoryApplications[index];
    }
    return memoryApplications[0];
  },
};
