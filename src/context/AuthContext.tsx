import React, { createContext, useContext, useState, useEffect } from "react";
import { UserRole, toCanonicalRole } from "../types/user";
import { Talent } from "../types/talent";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { authService, AuthUser } from "../services/authService";
import { myProfileService } from "../services/myProfileService";
import { createAvatarSvg, COLOR_ACCENT } from "../utils/mediaGenerators";

// Identifiants de référentiels (vraies clés étrangères) transmis à l'inscription
// pour créer le profil sportif côté serveur.
export interface SignupIds {
  sportId?: string;
  regionId?: string;
  city?: string;
  dateOfBirth?: string;
  positionId?: string;
  // Structure (club, académie…) : fiche créée côté serveur à l'inscription.
  orgName?: string;
  orgType?: string;
}

// Talent vierge : aucune donnée de démo. Le parcours sportif (discipline, poste,
// ville…) reste vide tant qu'il n'est pas saisi, plutôt que d'emprunter l'identité
// d'un talent fictif.
const BLANK_TALENT: Talent = {
  id: 0,
  role: "joueur",
  prenom: "",
  nom: "",
  age: 0,
  nationalite: "Sénégalaise",
  ville: "",
  taille: 0,
  poids: 0,
  pied: "Droit",
  poste: "",
  postes_secondaires: [],
  mineur: false,
  club: "",
  division: "",
  statut: "Agent libre",
  discipline: "",
  photo: "",
  verified: false,
  verification_status: "unverified",
  stats: [],
  videos: [],
  clubs_precedents: [],
};

// Superpose l'identité réelle (nom + avatar) du profil Supabase sur le talent
// courant, sans toucher au parcours sportif déjà saisi dans la session.
function withProfileIdentity(prev: Talent, u: AuthUser): Talent {
  const prenom = u.firstName || prev.prenom;
  const nom = u.lastName ?? prev.nom;
  const initials = `${prenom[0] || "T"}${nom[0] || ""}`.toUpperCase();
  return {
    ...prev,
    prenom,
    nom,
    photo: u.avatarUrl || prev.photo || createAvatarSvg(initials, COLOR_ACCENT),
  };
}

interface AuthContextType {
  loggedIn: boolean;
  role: UserRole | null;
  currentTalent: Talent;
  user: AuthUser | null;
  loading: boolean;
  login: (
    role?: UserRole | string,
    email?: string,
    password?: string,
  ) => Promise<void> | void;
  logout: () => Promise<void> | void;
  register: (
    role: UserRole | string,
    talentData?: Partial<Talent>,
    email?: string,
    password?: string,
    ids?: SignupIds,
  ) => Promise<void> | void;
  updateCurrentTalent: (data: Partial<Talent>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [role, setRole] = useState<UserRole | null>(null);
  const [currentTalent, setCurrentTalent] = useState<Talent>(BLANK_TALENT);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize session from Supabase on mount
  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (isSupabaseConfigured && supabase) {
        try {
          const session = await authService.getSession();
          if (session?.user && mounted) {
            setUser(session.user);
            setLoggedIn(true);
            setRole(session.user.role || "talent");
            setCurrentTalent((prev) => withProfileIdentity(prev, session.user!));
            const t = await myProfileService.getMyTalent(session.user.id);
            if (t && mounted) setCurrentTalent(t);
          }
        } catch (err) {
          console.warn("[AuthContext] Session init notice:", err);
        }
      }
      if (mounted) setLoading(false);
    }

    initAuth();

    // Supabase auth state change listener
    let subscription: any = null;
    if (isSupabaseConfigured && supabase) {
      const { data } = supabase.auth.onAuthStateChange(
        async (_event, session) => {
          if (!mounted) return;
          if (session?.user && session.user.email_confirmed_at) {
            const profile = await authService.getUserProfile(session.user.id);
            const activeUser: AuthUser = profile || {
              id: session.user.id,
              email: session.user.email || "",
              role: toCanonicalRole(session.user.user_metadata?.role),
            };
            setUser(activeUser);
            setLoggedIn(true);
            setRole(activeUser.role);
            setCurrentTalent((prev) => withProfileIdentity(prev, activeUser));
            const t = await myProfileService.getMyTalent(activeUser.id);
            if (t && mounted) setCurrentTalent(t);
          } else {
            setUser(null);
            setLoggedIn(false);
            setRole(null);
            setCurrentTalent(BLANK_TALENT);
          }
        },
      );
      subscription = data?.subscription;
    }

    return () => {
      mounted = false;
      if (subscription) subscription.unsubscribe();
    };
  }, []);

  const login = async (
    newRole: UserRole | string = "talent",
    email?: string,
    password?: string,
  ) => {
    const canonicalRole = toCanonicalRole(newRole);
    if (isSupabaseConfigured) {
      if (!email || !password)
        throw new Error(
          "Renseignez votre adresse e-mail et votre mot de passe.",
        );
      const res = await authService.signIn({ email, password });
      if (!res.user || res.error)
        throw new Error(res.error || "La connexion a échoué.");
      if (!(await authService.currentEmailConfirmed())) {
        await authService.signOut().catch(() => {});
        throw new Error(
          "Confirmez d’abord votre adresse e-mail : cliquez le lien reçu par e-mail (pensez aux spams).",
        );
      }
      setUser(res.user);
      setLoggedIn(true);
      setRole(res.user.role || canonicalRole);
      setCurrentTalent((prev) => withProfileIdentity(prev, res.user!));
      const t = await myProfileService.getMyTalent(res.user.id);
      if (t) setCurrentTalent(t);
      return;
    }
    // Explicit demo mode only when no backend is configured.
    setLoggedIn(true);
    setRole(canonicalRole);
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      try {
        await authService.signOut();
      } catch (err) {
        console.warn("[AuthContext.logout] SignOut notice:", err);
      }
    }
    setLoggedIn(false);
    setRole(null);
    setUser(null);
    setCurrentTalent(BLANK_TALENT);
  };

  const register = async (
    newRole: UserRole | string,
    talentData?: Partial<Talent>,
    email?: string,
    password?: string,
    ids?: SignupIds,
  ) => {
    const canonicalRole = toCanonicalRole(newRole);
    if (isSupabaseConfigured) {
      if (!email || !password)
        throw new Error(
          "Renseignez votre adresse e-mail et votre mot de passe.",
        );
      const res = await authService.signUp({
        email,
        password,
        role: canonicalRole,
        fullName: talentData
          ? `${talentData.prenom} ${talentData.nom}`.trim()
          : undefined,
        sportId: ids?.sportId,
        regionId: ids?.regionId,
        city: ids?.city,
        dateOfBirth: ids?.dateOfBirth,
        positionId: ids?.positionId,
        orgName: ids?.orgName,
        orgType: ids?.orgType,
      });
      if (!res.user || res.error)
        throw new Error(res.error || "L’inscription a échoué.");
      // Juste après une inscription, l'e-mail n'est jamais confirmé. GoTrue
      // délivre pourtant une session : on la coupe et on exige la confirmation
      // avant toute connexion (le profil sportif est créé côté serveur par le
      // trigger, il sera chargé à la première connexion confirmée).
      await authService.signOut().catch(() => {});
      throw new Error(
        "Compte créé ! Confirmez votre adresse e-mail (pensez aux spams) avant de vous connecter.",
      );
    }
    // Mode démo (aucun backend) : connexion locale immédiate.
    setLoggedIn(true);
    setRole(canonicalRole);
    if (talentData) {
      setCurrentTalent((prev) => ({
        ...prev,
        ...talentData,
        id: Date.now(),
        stats: [],
        videos: [],
        clubs_precedents: [],
        verified: false,
        verification_status: "unverified",
        photo: createAvatarSvg(
          `${talentData.prenom?.[0] || "T"}${talentData.nom?.[0] || "T"}`,
          COLOR_ACCENT,
        ),
      }));
    }
  };

  const updateCurrentTalent = (data: Partial<Talent>) => {
    setCurrentTalent((prev) => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider
      value={{
        loggedIn,
        role,
        currentTalent,
        user,
        loading,
        login,
        logout,
        register,
        updateCurrentTalent,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
