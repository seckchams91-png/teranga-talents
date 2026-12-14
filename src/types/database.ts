export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'talent' | 'organization' | 'professional' | 'admin';
export type VerificationStatus = 'unverified' | 'pending' | 'verified';
export type OpportunityStatus = 'draft' | 'published' | 'closed' | 'archived';
export type ApplicationStatus = 'new' | 'reviewing' | 'shortlisted' | 'invited' | 'declined' | 'withdrawn';
export type VideoType = 'match' | 'training' | 'competition' | 'highlights' | 'physical_test' | 'technical';
export type ModerationStatus = 'pending' | 'approved' | 'rejected';
export type ProfessionalTypeDb = 'coach' | 'physical_trainer' | 'agent' | 'scout' | 'recruiter' | 'other';

export interface Database {
  public: {
    Tables: {
      regions: {
        Row: {
          id: string;
          name: string;
          code: string;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          code: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          code?: string;
          created_at?: string;
        };
      };
      sports: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
      };
      disciplines: {
        Row: {
          id: string;
          sport_id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id: string;
          sport_id: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          sport_id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
      };
      positions_specialties: {
        Row: {
          id: string;
          sport_id: string;
          name: string;
          category: string;
          created_at: string;
        };
        Insert: {
          id: string;
          sport_id: string;
          name: string;
          category?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          sport_id?: string;
          name?: string;
          category?: string;
          created_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          display_name: string | null;
          avatar_url: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          first_name: string;
          last_name: string;
          display_name?: string | null;
          avatar_url?: string | null;
          role: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string;
          last_name?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
      };
      organizations: {
        Row: {
          id: string;
          owner_user_id: string;
          slug: string;
          name: string;
          organization_type: string;
          description: string;
          mission: string | null;
          history: string | null;
          sport_id: string | null;
          region_id: string;
          city: string;
          address_public: string | null;
          professional_email: string | null;
          professional_phone: string | null;
          website_url: string | null;
          logo_url: string | null;
          cover_url: string | null;
          founded_year: number | null;
          verification_status: VerificationStatus;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_user_id: string;
          slug: string;
          name: string;
          organization_type: string;
          description: string;
          mission?: string | null;
          history?: string | null;
          sport_id?: string | null;
          region_id: string;
          city: string;
          address_public?: string | null;
          professional_email?: string | null;
          professional_phone?: string | null;
          website_url?: string | null;
          logo_url?: string | null;
          cover_url?: string | null;
          founded_year?: number | null;
          verification_status?: VerificationStatus;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          owner_user_id?: string;
          slug?: string;
          name?: string;
          organization_type?: string;
          description?: string;
          mission?: string | null;
          history?: string | null;
          sport_id?: string | null;
          region_id?: string;
          city?: string;
          address_public?: string | null;
          professional_email?: string | null;
          professional_phone?: string | null;
          website_url?: string | null;
          logo_url?: string | null;
          cover_url?: string | null;
          founded_year?: number | null;
          verification_status?: VerificationStatus;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      professional_profiles: {
        Row: {
          id: string;
          user_id: string;
          slug: string;
          professional_type: ProfessionalTypeDb;
          bio: string | null;
          sport_id: string | null;
          region_id: string | null;
          city: string | null;
          organization_id: string | null;
          verification_status: VerificationStatus;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          slug: string;
          professional_type: ProfessionalTypeDb;
          bio?: string | null;
          sport_id?: string | null;
          region_id?: string | null;
          city?: string | null;
          organization_id?: string | null;
          verification_status?: VerificationStatus;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          slug?: string;
          professional_type?: ProfessionalTypeDb;
          bio?: string | null;
          sport_id?: string | null;
          region_id?: string | null;
          city?: string | null;
          organization_id?: string | null;
          verification_status?: VerificationStatus;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      talent_profiles: {
        Row: {
          id: string;
          user_id: string;
          slug: string;
          date_of_birth: string;
          gender: string | null;
          sport_id: string;
          discipline_id: string | null;
          primary_position_id: string | null;
          secondary_positions: string[] | null;
          region_id: string;
          city: string;
          dominant_side: string | null;
          height_cm: number | null;
          weight_kg: number | null;
          bio: string | null;
          current_organization_id: string | null;
          availability_status: string;
          verification_status: VerificationStatus;
          profile_visibility: 'public' | 'registered_only' | 'private';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          slug: string;
          date_of_birth: string;
          gender?: string | null;
          sport_id: string;
          discipline_id?: string | null;
          primary_position_id?: string | null;
          secondary_positions?: string[] | null;
          region_id: string;
          city: string;
          dominant_side?: string | null;
          height_cm?: number | null;
          weight_kg?: number | null;
          bio?: string | null;
          current_organization_id?: string | null;
          availability_status?: string;
          verification_status?: VerificationStatus;
          profile_visibility?: 'public' | 'registered_only' | 'private';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          slug?: string;
          date_of_birth?: string;
          gender?: string | null;
          sport_id?: string;
          discipline_id?: string | null;
          primary_position_id?: string | null;
          secondary_positions?: string[] | null;
          region_id?: string;
          city?: string;
          dominant_side?: string | null;
          height_cm?: number | null;
          weight_kg?: number | null;
          bio?: string | null;
          current_organization_id?: string | null;
          availability_status?: string;
          verification_status?: VerificationStatus;
          profile_visibility?: 'public' | 'registered_only' | 'private';
          created_at?: string;
          updated_at?: string;
        };
      };
      talent_private_contacts: {
        Row: {
          id: string;
          talent_id: string;
          private_phone: string | null;
          private_email: string | null;
          private_address: string | null;
          guardian_name: string | null;
          guardian_relationship: string | null;
          guardian_phone: string | null;
          guardian_email: string | null;
          parental_consent_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          talent_id: string;
          private_phone?: string | null;
          private_email?: string | null;
          private_address?: string | null;
          guardian_name?: string | null;
          guardian_relationship?: string | null;
          guardian_phone?: string | null;
          guardian_email?: string | null;
          parental_consent_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          talent_id?: string;
          private_phone?: string | null;
          private_email?: string | null;
          private_address?: string | null;
          guardian_name?: string | null;
          guardian_relationship?: string | null;
          guardian_phone?: string | null;
          guardian_email?: string | null;
          parental_consent_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      talent_career_entries: {
        Row: {
          id: string;
          talent_id: string;
          organization_id: string | null;
          organization_name_snapshot: string | null;
          start_date: string | null;
          end_date: string | null;
          category: string | null;
          position: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          talent_id: string;
          organization_id?: string | null;
          organization_name_snapshot?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          category?: string | null;
          position?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          talent_id?: string;
          organization_id?: string | null;
          organization_name_snapshot?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          category?: string | null;
          position?: string | null;
          description?: string | null;
          created_at?: string;
        };
      };
      talent_season_stats: {
        Row: {
          id: string;
          talent_id: string;
          season: string;
          organization_id: string | null;
          matches: number;
          goals: number | null;
          assists: number | null;
          sport_specific_data: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          talent_id: string;
          season: string;
          organization_id?: string | null;
          matches?: number;
          goals?: number | null;
          assists?: number | null;
          sport_specific_data?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          talent_id?: string;
          season?: string;
          organization_id?: string | null;
          matches?: number;
          goals?: number | null;
          assists?: number | null;
          sport_specific_data?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      talent_videos: {
        Row: {
          id: string;
          talent_id: string;
          title: string;
          description: string | null;
          video_type: VideoType;
          storage_provider: string;
          storage_path: string;
          thumbnail_path: string | null;
          duration_seconds: number | null;
          performed_at: string | null;
          competition: string | null;
          position_played: string | null;
          visibility: 'public' | 'registered_only' | 'private';
          moderation_status: ModerationStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          talent_id: string;
          title: string;
          description?: string | null;
          video_type: VideoType;
          storage_provider?: string;
          storage_path: string;
          thumbnail_path?: string | null;
          duration_seconds?: number | null;
          performed_at?: string | null;
          competition?: string | null;
          position_played?: string | null;
          visibility?: 'public' | 'registered_only' | 'private';
          moderation_status?: ModerationStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          talent_id?: string;
          title?: string;
          description?: string | null;
          video_type?: VideoType;
          storage_provider?: string;
          storage_path?: string;
          thumbnail_path?: string | null;
          duration_seconds?: number | null;
          performed_at?: string | null;
          competition?: string | null;
          position_played?: string | null;
          visibility?: 'public' | 'registered_only' | 'private';
          moderation_status?: ModerationStatus;
          created_at?: string;
        };
      };
      opportunities: {
        Row: {
          id: string;
          organization_id: string;
          slug: string;
          type: string;
          title: string;
          sport_id: string;
          region_id: string;
          city: string;
          start_date: string;
          end_date: string | null;
          application_deadline: string | null;
          minimum_age: number | null;
          maximum_age: number | null;
          places: number | null;
          description: string;
          status: OpportunityStatus;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          slug: string;
          type: string;
          title: string;
          sport_id: string;
          region_id: string;
          city: string;
          start_date: string;
          end_date?: string | null;
          application_deadline?: string | null;
          minimum_age?: number | null;
          maximum_age?: number | null;
          places?: number | null;
          description: string;
          status?: OpportunityStatus;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          slug?: string;
          type?: string;
          title?: string;
          sport_id?: string;
          region_id?: string;
          city?: string;
          start_date?: string;
          end_date?: string | null;
          application_deadline?: string | null;
          minimum_age?: number | null;
          maximum_age?: number | null;
          places?: number | null;
          description?: string;
          status?: OpportunityStatus;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      opportunity_requirements: {
        Row: {
          id: string;
          opportunity_id: string;
          requirement_type: string;
          label: string;
          value: Json | null;
          required: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          opportunity_id: string;
          requirement_type: string;
          label: string;
          value?: Json | null;
          required?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          opportunity_id?: string;
          requirement_type?: string;
          label?: string;
          value?: Json | null;
          required?: boolean;
          created_at?: string;
        };
      };
      applications: {
        Row: {
          id: string;
          opportunity_id: string;
          talent_id: string;
          message: string | null;
          status: ApplicationStatus;
          submitted_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          opportunity_id: string;
          talent_id: string;
          message?: string | null;
          status?: ApplicationStatus;
          submitted_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          opportunity_id?: string;
          talent_id?: string;
          message?: string | null;
          status?: ApplicationStatus;
          submitted_at?: string;
          updated_at?: string;
        };
      };
      application_notes: {
        Row: {
          id: string;
          application_id: string;
          author_user_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          application_id: string;
          author_user_id: string;
          content: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          application_id?: string;
          author_user_id?: string;
          content?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      saved_talents: {
        Row: {
          id: string;
          organization_id: string;
          talent_id: string;
          saved_by_user_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          talent_id: string;
          saved_by_user_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          talent_id?: string;
          saved_by_user_id?: string;
          created_at?: string;
        };
      };
      shortlists: {
        Row: {
          id: string;
          organization_id: string;
          name: string;
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          name: string;
          created_by: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          name?: string;
          created_by?: string;
          created_at?: string;
        };
      };
      shortlist_members: {
        Row: {
          shortlist_id: string;
          talent_id: string;
          created_at: string;
        };
        Insert: {
          shortlist_id: string;
          talent_id: string;
          created_at?: string;
        };
        Update: {
          shortlist_id?: string;
          talent_id?: string;
          created_at?: string;
        };
      };
      saved_opportunities: {
        Row: {
          user_id: string;
          opportunity_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          opportunity_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          opportunity_id?: string;
          created_at?: string;
        };
      };
      verification_requests: {
        Row: {
          id: string;
          subject_type: 'organization' | 'professional' | 'talent';
          subject_id: string;
          submitted_by: string;
          status: 'pending' | 'approved' | 'rejected';
          submitted_at: string;
          reviewed_at: string | null;
          reviewed_by: string | null;
        };
        Insert: {
          id?: string;
          subject_type: 'organization' | 'professional' | 'talent';
          subject_id: string;
          submitted_by: string;
          status?: 'pending' | 'approved' | 'rejected';
          submitted_at?: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
        };
        Update: {
          id?: string;
          subject_type?: 'organization' | 'professional' | 'talent';
          subject_id?: string;
          submitted_by?: string;
          status?: 'pending' | 'approved' | 'rejected';
          submitted_at?: string;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
        };
      };
    };
    Functions: {
      track_site_visit: { Args: { p_visit: string; p_path: string }; Returns: undefined };
      site_traffic_daily: { Args: { p_days: number }; Returns: { day: string; visits: number; page_views: number }[] };
    };
  };
}
