import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { UserRole, toCanonicalRole } from '../types/user';

export interface AuthProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  role: UserRole;
  avatarUrl?: string;
}

export type AuthUser = AuthProfile;

export const authService = {
  /**
   * Registers a new user with Supabase Auth and creates their profile.
   * Enforces canonical UserRole ('talent' | 'organization' | 'professional' | 'admin').
   */
  async signUp(params: {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    role: UserRole | string;
    fullName?: string;
    // Profil sportif facultatif : créé côté serveur par le trigger
    // on_auth_user_created à partir de ces métadonnées (voir migration 8).
    sportId?: string;
    regionId?: string;
    city?: string;
    dateOfBirth?: string;
    positionId?: string;
    orgName?: string;
    orgType?: string;
  }): Promise<{ user: AuthProfile | null; error: string | null }> {
    const fName = params.firstName || params.fullName?.split(' ')[0] || 'Sportif';
    const lName = params.lastName || params.fullName?.split(' ').slice(1).join(' ') || '';
    let canonicalRole = toCanonicalRole(params.role);
    if (canonicalRole === 'admin') {
      canonicalRole = 'talent'; // Public signups can never claim the admin role
    }

    if (!isSupabaseConfigured || !supabase) {
      return {
        user: {
          id: `demo-${Date.now()}`,
          email: params.email,
          firstName: fName,
          lastName: lName,
          displayName: `${fName} ${lName}`.trim(),
          role: canonicalRole,
        },
        error: null,
      };
    }

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: params.email,
        password: params.password,
        options: {
          data: {
            first_name: fName,
            last_name: lName,
            role: canonicalRole,
            ...(canonicalRole === "talent" &&
            params.sportId &&
            params.regionId &&
            params.city &&
            params.dateOfBirth
              ? {
                  sport_id: params.sportId,
                  region_id: params.regionId,
                  city: params.city,
                  date_of_birth: params.dateOfBirth,
                  ...(params.positionId
                    ? { position_id: params.positionId }
                    : {}),
                }
              : {}),
            ...(canonicalRole === "organization" &&
            params.orgName &&
            params.regionId &&
            params.city
              ? {
                  org_name: params.orgName,
                  org_type: params.orgType || "Club",
                  region_id: params.regionId,
                  city: params.city,
                  ...(params.sportId ? { sport_id: params.sportId } : {}),
                }
              : {}),
          },
        },
      });

      if (authError || !data.user) {
        return { user: null, error: authError?.message || 'Erreur lors de l’inscription.' };
      }

      // The profile row is created server-side by the on_auth_user_created trigger
      // from the signUp metadata above (works even before e-mail confirmation).
      const displayName = `${fName} ${lName}`.trim();

      return {
        user: {
          id: data.user.id,
          email: data.user.email || params.email,
          firstName: fName,
          lastName: lName,
          displayName,
          role: canonicalRole,
        },
        error: null,
      };
    } catch (err: any) {
      return { user: null, error: err.message || 'Erreur inattendue lors de l’inscription.' };
    }
  },

  /**
   * Logs in an existing user with email and password.
   */
  async signIn(
    params: { email: string; password: string } | string,
    maybePassword?: string
  ): Promise<{ user: AuthProfile | null; error: string | null }> {
    const email = typeof params === 'string' ? params : params.email;
    const password = typeof params === 'string' ? (maybePassword || '') : params.password;

    if (!isSupabaseConfigured || !supabase) {
      return {
        user: {
          id: 'demo-user',
          email,
          firstName: 'Utilisateur',
          lastName: 'Démo',
          displayName: 'Utilisateur Démo',
          role: 'talent',
        },
        error: null,
      };
    }

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError || !data.user) {
        return { user: null, error: authError?.message || 'Identifiants invalides.' };
      }

      const profile = await this.getUserProfile(data.user.id);
      return {
        user: profile || {
          id: data.user.id,
          email: data.user.email || email,
          role: toCanonicalRole(data.user.user_metadata?.role),
        },
        error: null,
      };
    } catch (err: any) {
      return { user: null, error: err.message || 'Erreur de connexion.' };
    }
  },

  /**
   * Gets current user session
   */
  async getSession(): Promise<{ user: AuthProfile | null } | null> {
    if (!isSupabaseConfigured || !supabase) return null;
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) return null;

      // GoTrue délivre une session avant la confirmation de l'e-mail. On ne
      // considère la session valide que si l'adresse e-mail est confirmée.
      // (On ne se fie qu'à email_confirmed_at : confirmed_at peut être posé
      // à l'inscription alors que l'e-mail n'est pas vérifié.)
      if (!session.user.email_confirmed_at) return null;

      const profile = await this.getUserProfile(session.user.id);
      return {
        user: profile || {
          id: session.user.id,
          email: session.user.email || '',
          role: toCanonicalRole(session.user.user_metadata?.role),
        },
      };
    } catch {
      return null;
    }
  },

  /**
   * Gets safe public profile fields (id, first_name, last_name, display_name, role, avatar_url)
   */
  async getUserProfile(userId: string): Promise<AuthProfile | null> {
    if (!isSupabaseConfigured || !supabase) return null;
    try {
      const { data, error } = await (supabase as any)
        .from('profiles')
        .select('id, first_name, last_name, display_name, role, avatar_url')
        .eq('id', userId)
        .single();

      if (error || !data) return null;

      return {
        id: data.id,
        email: '',
        firstName: data.first_name,
        lastName: data.last_name,
        displayName: data.display_name || `${data.first_name} ${data.last_name}`.trim(),
        role: toCanonicalRole(data.role),
        avatarUrl: data.avatar_url,
      };
    } catch {
      return null;
    }
  },

  /**
   * Renvoie l'e-mail de confirmation d'inscription à l'adresse donnée.
   */
  async resendConfirmation(email: string): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase) return { error: null };
    try {
      const { error } = await supabase.auth.resend({ type: "signup", email });
      return { error: error?.message || null };
    } catch (err: any) {
      return { error: err.message || "Envoi impossible." };
    }
  },

  /**
   * Autorité serveur : l'e-mail de l'utilisateur courant est-il confirmé ?
   * Utilisé pour refuser l'accès tant que l'adresse n'est pas vérifiée.
   */
  async currentEmailConfirmed(): Promise<boolean> {
    if (!isSupabaseConfigured || !supabase) return true;
    try {
      const { data } = await supabase.auth.getUser();
      return Boolean(data.user?.email_confirmed_at);
    } catch {
      return false;
    }
  },

  /**
   * Signs out current user
   */
  async signOut(): Promise<{ error: string | null }> {
    if (!isSupabaseConfigured || !supabase) return { error: null };
    try {
      const { error } = await supabase.auth.signOut();
      return { error: error?.message || null };
    } catch (err: any) {
      return { error: err.message };
    }
  },
};
