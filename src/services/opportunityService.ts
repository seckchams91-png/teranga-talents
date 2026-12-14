import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { deriveOpportunityUiStatus, Opportunity } from "../types/opportunity";
import { lookupService } from "./lookupService";

const sb = () => supabase as any;
const live = () => isSupabaseConfigured && Boolean(supabase);

// Les écrans (favoris) identifient une offre par un nombre ; la base utilise
// des UUID. Nombre stable, distinct des anciens identifiants de démo.
export const numericId = (uuid: string) =>
  2_000_000_000 + parseInt(uuid.replace(/-/g, "").slice(0, 7), 16);

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);

function randomSuffix(): string {
  const b = new Uint8Array(4);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

export const fmtDate = (d?: string | null) =>
  d
    ? new Date(`${d}T12:00:00`).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

export const OPPORTUNITY_TYPES = [
  "Détection",
  "Essai",
  "Recrutement",
  "Tournoi",
  "Stage",
  "Programme",
  "Bourse",
];

export const ORGANIZATION_TYPES = [
  "Club",
  "Académie",
  "Centre de formation",
  "École de sport",
  "Association",
  "Fédération / Ligue",
];

export type ApplicationStatus =
  | "new"
  | "reviewing"
  | "shortlisted"
  | "invited"
  | "declined"
  | "withdrawn";

export const APPLICATION_STATUS_LABEL: Record<ApplicationStatus, string> = {
  new: "Nouvelle",
  reviewing: "En cours d’examen",
  shortlisted: "Présélectionnée",
  invited: "Invitée",
  declined: "Non retenue",
  withdrawn: "Retirée",
};

export interface OpportunityRow {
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
  status: "draft" | "published" | "closed" | "archived";
  created_at: string;
}

export interface OrganizationRow {
  id: string;
  owner_user_id: string;
  slug: string;
  name: string;
  organization_type: string;
  description: string;
  sport_id: string | null;
  region_id: string;
  city: string;
  professional_email: string | null;
  professional_phone: string | null;
  website_url: string | null;
  verification_status: "unverified" | "pending" | "verified";
}

const OPP_COLUMNS =
  "id, organization_id, slug, type, title, sport_id, region_id, city, start_date, end_date, application_deadline, minimum_age, maximum_age, places, description, status, created_at";
const ORG_COLUMNS =
  "id, owner_user_id, slug, name, organization_type, description, sport_id, region_id, city, professional_email, professional_phone, website_url, verification_status";

export const ageLabel = (min: number | null, max: number | null) =>
  min && max
    ? `${min}–${max} ans`
    : min
      ? `${min} ans et +`
      : max
        ? `Jusqu’à ${max} ans`
        : "Tous âges";

// Offre accessible aux mineurs : on demande l'accord du représentant légal.
export const isOpenToMinors = (o: Pick<OpportunityRow, "minimum_age">) =>
  !o.minimum_age || o.minimum_age < 18;

/** Adapte une ligne de la base au format des cartes et pages du site. */
export async function toOpportunity(
  row: OpportunityRow,
  org?: Pick<OrganizationRow, "name" | "verification_status">,
): Promise<Opportunity & { uuid: string; slug: string; organizationId: string }> {
  const [sports, regions] = await Promise.all([
    lookupService.getSports(),
    lookupService.getRegions(),
  ]);
  const sport = sports.find((s) => s.id === row.sport_id)?.name || "";
  const verified = org?.verification_status === "verified";
  return {
    id: numericId(row.id),
    uuid: row.id,
    slug: row.slug,
    organizationId: row.organization_id,
    type: row.type,
    titre: row.title,
    structure: org?.name || "Structure",
    verified,
    verificationStatus: org?.verification_status || "unverified",
    // Les filtres utilisent les noms courts (« Lutte »).
    sport: sport.startsWith("Lutte") ? "Lutte" : sport,
    ville: row.city,
    region: regions.find((r) => r.id === row.region_id)?.name || "",
    date: fmtDate(row.start_date) + (row.end_date ? ` → ${fmtDate(row.end_date)}` : ""),
    dateLimite: fmtDate(row.application_deadline) || undefined,
    age: ageLabel(row.minimum_age, row.maximum_age),
    niveau: "",
    places: row.places,
    statut: deriveOpportunityUiStatus(
      row.status,
      row.application_deadline || undefined,
    ),
    dbStatus: row.status,
    postes: [],
    description: row.description,
    conditions: [],
    demo: false,
    source: "Offre publiée sur Teranga Talents",
  };
}

export type LiveOpportunity = Awaited<ReturnType<typeof toOpportunity>>;

async function orgsById(ids: string[]) {
  if (!ids.length) return {} as Record<string, OrganizationRow>;
  const { data } = await sb()
    .from("organizations")
    .select(ORG_COLUMNS)
    .in("id", [...new Set(ids)]);
  return Object.fromEntries(
    ((data || []) as OrganizationRow[]).map((o) => [o.id, o]),
  );
}

export const opportunityService = {
  // ---------------------------------------------------------------- public
  async listPublished(): Promise<LiveOpportunity[]> {
    if (!live()) return [];
    const { data, error } = await sb()
      .from("opportunities")
      .select(OPP_COLUMNS)
      .eq("status", "published")
      .order("start_date", { ascending: true });
    if (error || !data) return [];
    const orgs = await orgsById(data.map((o: OpportunityRow) => o.organization_id));
    return Promise.all(
      (data as OpportunityRow[]).map((r) => toOpportunity(r, orgs[r.organization_id])),
    );
  },

  async getOrganization(id: string): Promise<OrganizationRow | null> {
    if (!live()) return null;
    const { data } = await sb()
      .from("organizations")
      .select(ORG_COLUMNS)
      .eq("id", id)
      .maybeSingle();
    return data || null;
  },

  // ------------------------------------------------------------- structure
  async getMyOrganization(userId: string): Promise<OrganizationRow | null> {
    if (!live()) return null;
    const { data } = await sb()
      .from("organizations")
      .select(ORG_COLUMNS)
      .eq("owner_user_id", userId)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    return data || null;
  },

  async saveMyOrganization(
    userId: string,
    existing: OrganizationRow | null,
    input: Pick<
      OrganizationRow,
      | "name"
      | "organization_type"
      | "description"
      | "sport_id"
      | "region_id"
      | "city"
      | "professional_email"
      | "professional_phone"
      | "website_url"
    >,
  ): Promise<{ error: string | null }> {
    if (!live()) return { error: "Indisponible en mode démo." };
    if (existing) {
      const { error } = await sb()
        .from("organizations")
        .update(input)
        .eq("id", existing.id);
      return { error: error?.message || null };
    }
    const { error } = await sb()
      .from("organizations")
      .insert({
        ...input,
        owner_user_id: userId,
        slug: `${slugify(input.name) || "structure"}-${randomSuffix()}`,
      });
    return { error: error?.message || null };
  },

  async listMine(orgId: string): Promise<(OpportunityRow & { applicationCount: number })[]> {
    if (!live()) return [];
    const { data } = await sb()
      .from("opportunities")
      .select(`${OPP_COLUMNS}, applications(count)`)
      .eq("organization_id", orgId)
      .order("created_at", { ascending: false });
    return ((data || []) as any[]).map((r) => ({
      ...r,
      applicationCount: r.applications?.[0]?.count || 0,
    }));
  },

  async saveOpportunity(
    orgId: string,
    existing: OpportunityRow | null,
    input: Omit<
      OpportunityRow,
      "id" | "organization_id" | "slug" | "created_at"
    >,
  ): Promise<{ error: string | null }> {
    if (!live()) return { error: "Indisponible en mode démo." };
    if (existing) {
      const { error } = await sb()
        .from("opportunities")
        .update(input)
        .eq("id", existing.id);
      return { error: error?.message || null };
    }
    const { error } = await sb()
      .from("opportunities")
      .insert({
        ...input,
        organization_id: orgId,
        slug: `${slugify(input.title) || "offre"}-${randomSuffix()}`,
      });
    return { error: error?.message || null };
  },

  async setOpportunityStatus(
    id: string,
    status: OpportunityRow["status"],
  ): Promise<{ error: string | null }> {
    if (!live()) return { error: null };
    const { error } = await sb()
      .from("opportunities")
      .update({ status })
      .eq("id", id);
    return { error: error?.message || null };
  },

  // Candidatures reçues pour une offre (RLS : structure propriétaire).
  async listApplicationsFor(opportunityId: string) {
    if (!live()) return [];
    const { data } = await sb()
      .from("applications")
      .select("id, talent_id, message, status, submitted_at")
      .eq("opportunity_id", opportunityId)
      .order("submitted_at", { ascending: true });
    const apps = (data || []) as {
      id: string;
      talent_id: string;
      message: string | null;
      status: ApplicationStatus;
      submitted_at: string;
    }[];
    if (!apps.length) return [];
    const { data: talents } = await sb()
      .from("talent_profiles_public")
      .select("id, user_id, slug, city, sport_id, age_years, is_minor")
      .in("id", apps.map((a) => a.talent_id));
    const { data: people } = await sb()
      .from("public_profiles")
      .select("id, display_name, avatar_url")
      .in("id", (talents || []).map((t: any) => t.user_id));
    const sports = await lookupService.getSports();
    return apps.map((a) => {
      const t = (talents || []).find((x: any) => x.id === a.talent_id);
      const p = (people || []).find((x: any) => x.id === t?.user_id);
      return {
        ...a,
        talentName: p?.display_name || "Talent",
        talentSlug: t?.slug || "",
        age: t?.age_years ?? null,
        isMinor: Boolean(t?.is_minor),
        city: t?.city || "",
        sport: sports.find((s) => s.id === t?.sport_id)?.name || "",
      };
    });
  },

  async setApplicationStatus(
    id: string,
    status: ApplicationStatus,
  ): Promise<{ error: string | null }> {
    if (!live()) return { error: null };
    const { data, error } = await sb()
      .from("applications")
      .update({ status })
      .eq("id", id)
      .select("id");
    if (error) return { error: error.message };
    if (!data?.length) return { error: "Action refusée." };
    return { error: null };
  },

  // --------------------------------------------------------------- talent
  async apply(
    userId: string,
    opportunityId: string,
    message: string,
  ): Promise<{ error: string | null }> {
    if (!live()) return { error: "Indisponible en mode démo." };
    const { data: t } = await sb()
      .from("talent_profiles")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();
    if (!t)
      return { error: "Complète d’abord ton profil sportif (Mon profil → Modifier mon profil)." };
    const { error } = await sb().from("applications").insert({
      opportunity_id: opportunityId,
      talent_id: t.id,
      message: message.trim(),
    });
    if (error?.code === "23505")
      return { error: "Tu as déjà postulé à cette offre." };
    return { error: error?.message || null };
  },

  async listMyApplications(userId: string) {
    if (!live()) return [];
    const { data: t } = await sb()
      .from("talent_profiles")
      .select("id")
      .eq("user_id", userId)
      .maybeSingle();
    if (!t) return [];
    const { data } = await sb()
      .from("applications")
      .select("id, opportunity_id, status, submitted_at")
      .eq("talent_id", t.id)
      .order("submitted_at", { ascending: false });
    const apps = (data || []) as {
      id: string;
      opportunity_id: string;
      status: ApplicationStatus;
      submitted_at: string;
    }[];
    if (!apps.length) return [];
    const { data: opps } = await sb()
      .from("opportunities")
      .select("id, slug, title, city, start_date, organization_id")
      .in("id", apps.map((a) => a.opportunity_id));
    const orgs = await orgsById((opps || []).map((o: any) => o.organization_id));
    return apps.map((a) => {
      const o = (opps || []).find((x: any) => x.id === a.opportunity_id);
      const org = o ? orgs[o.organization_id] : undefined;
      return {
        ...a,
        title: o?.title || "Offre retirée",
        slug: o?.slug || "",
        city: o?.city || "",
        date: fmtDate(o?.start_date),
        orgName: org?.name || "",
        // Coordonnées de la structure communiquées à partir de l'invitation.
        contact:
          a.status === "invited" || a.status === "shortlisted"
            ? {
                email: org?.professional_email || "",
                phone: org?.professional_phone || "",
              }
            : null,
      };
    });
  },

  async appliedOpportunityIds(userId: string): Promise<string[]> {
    return (await this.listMyApplications(userId)).map((a) => a.opportunity_id);
  },

  async getOrganizationBySlug(slug: string): Promise<OrganizationRow | null> {
    if (!live()) return null;
    const { data } = await sb()
      .from("organizations")
      .select(ORG_COLUMNS)
      .eq("slug", slug)
      .maybeSingle();
    return data || null;
  },

  // Annuaire public et administration (lecture publique des structures).
  async listOrganizationsForAdmin(): Promise<OrganizationRow[]> {
    if (!live()) return [];
    const { data } = await sb()
      .from("organizations")
      .select(ORG_COLUMNS)
      .order("created_at", { ascending: false });
    return data || [];
  },

  async setOrganizationVerification(
    id: string,
    status: OrganizationRow["verification_status"],
  ): Promise<{ error: string | null }> {
    if (!live()) return { error: null };
    const { data, error } = await sb()
      .from("organizations")
      .update({ verification_status: status })
      .eq("id", id)
      .select("id");
    if (error) return { error: error.message };
    if (!data?.length) return { error: "Action refusée (compte non administrateur ?)." };
    return { error: null };
  },
};
