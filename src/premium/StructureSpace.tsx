import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { lookupService, Lookup } from "../services/lookupService";
import {
  APPLICATION_STATUS_LABEL,
  ApplicationStatus,
  ageLabel,
  fmtDate,
  OPPORTUNITY_TYPES,
  opportunityService,
  OpportunityRow,
  ORGANIZATION_TYPES,
  OrganizationRow,
} from "../services/opportunityService";
import { invalidateOpportunities } from "./Opportunities";
import { Icon, Modal } from "./ui";
import { MyPhotos } from "./Photos";
import { DeleteAccount } from "./DeleteAccount";

type MyOpportunity = OpportunityRow & { applicationCount: number };
type Applicant = Awaited<
  ReturnType<typeof opportunityService.listApplicationsFor>
>[number];

const STATUS_LABEL: Record<OpportunityRow["status"], string> = {
  draft: "Brouillon",
  published: "Publiée",
  closed: "Clôturée",
  archived: "Archivée",
};

// Statuts qu'une structure peut attribuer (« Retirée » appartient au talent).
const DECISIONS: ApplicationStatus[] = [
  "new",
  "reviewing",
  "shortlisted",
  "invited",
  "declined",
];

function useLookups() {
  const [sports, setSports] = useState<Lookup[]>([]);
  const [regions, setRegions] = useState<Lookup[]>([]);
  useEffect(() => {
    lookupService.getSports().then(setSports);
    lookupService.getRegions().then(setRegions);
  }, []);
  return { sports, regions };
}

export function StructureSpace() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [org, setOrg] = useState<OrganizationRow | null | undefined>(undefined);
  const [tab, setTab] = useState<"offres" | "structure" | "photos">("offres");
  const [offers, setOffers] = useState<MyOpportunity[] | null>(null);
  const [editing, setEditing] = useState<MyOpportunity | "new" | null>(null);
  const [viewing, setViewing] = useState<MyOpportunity | null>(null);
  const [message, setMessage] = useState("");

  const loadOrg = async () => {
    setOrg(user ? await opportunityService.getMyOrganization(user.id) : null);
  };
  const loadOffers = async (o = org) => {
    if (!o) return;
    setOffers(await opportunityService.listMine(o.id));
  };
  useEffect(() => {
    loadOrg();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);
  useEffect(() => {
    loadOffers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [org?.id]);

  const setStatus = async (o: MyOpportunity, status: OpportunityRow["status"]) => {
    const { error } = await opportunityService.setOpportunityStatus(o.id, status);
    setMessage(error || "");
    invalidateOpportunities();
    loadOffers();
  };

  if (org === undefined)
    return (
      <div className="premium inner-page container not-found">
        <p>Chargement de votre espace…</p>
      </div>
    );

  return (
    <div className="premium inner-page account-page">
      <div className="container">
        <div className="account-heading">
          <div>
            <p className="eyebrow">Espace structure</p>
            <h1>{org ? org.name.toUpperCase() : "VOTRE STRUCTURE."}</h1>
            {org && (
              <p>
                {org.organization_type} · {org.city}{" "}
                {org.verification_status === "verified" ? (
                  <span className="org-badge org-badge-verified">
                    <Icon name="check" size={14} /> Structure vérifiée
                  </span>
                ) : (
                  <span className="org-badge">
                    Non vérifiée · l’équipe Teranga vérifie les structures
                  </span>
                )}
              </p>
            )}
          </div>
          <button
            className="btn btn-outline"
            onClick={async () => {
              await logout();
              navigate("/");
            }}
          >
            Me déconnecter
          </button>
        </div>
        <DeleteAccount />

        {!org ? (
          <div className="account-panel">
            <h2>Présentez votre structure.</h2>
            <p>
              Ces informations apparaissent sur vos offres. Elles sont
              nécessaires pour publier.
            </p>
            <OrganizationForm
              existing={null}
              onSaved={async () => {
                await loadOrg();
              }}
            />
          </div>
        ) : (
          <>
            <div className="pills">
              {(
                [
                  ["offres", "Mes opportunités"],
                  ["structure", "Ma structure"],
                  ["photos", "Mes photos"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  className={tab === key ? "active" : ""}
                  aria-pressed={tab === key}
                  onClick={() => setTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "photos" && <MyPhotos />}

            {tab === "structure" && (
              <div className="account-panel">
                <h2>Ma structure</h2>
                <OrganizationForm
                  existing={org}
                  onSaved={async () => {
                    setMessage("Structure mise à jour.");
                    invalidateOpportunities();
                    await loadOrg();
                  }}
                />
              </div>
            )}

            {tab === "offres" && (
              <div className="account-panel">
                <div className="structure-offers-head">
                  <h2>Mes opportunités</h2>
                  <button
                    className="btn btn-green"
                    onClick={() => setEditing("new")}
                  >
                    Publier une opportunité <Icon />
                  </button>
                </div>
                {message && (
                  <p className="feedback" role="status">
                    {message}
                  </p>
                )}
                {offers === null ? (
                  <p>Chargement…</p>
                ) : offers.length === 0 ? (
                  <p>
                    Aucune offre pour le moment. Publiez une détection, un
                    essai ou un recrutement : les talents pourront postuler
                    avec leur passeport sportif.
                  </p>
                ) : (
                  <div className="structure-offers">
                    {offers.map((o) => (
                      <article className="structure-offer" key={o.id}>
                        <div>
                          <span className={`offer-status offer-status-${o.status}`}>
                            {STATUS_LABEL[o.status]}
                          </span>
                          <h3>{o.title}</h3>
                          <p>
                            {o.type} · {o.city} · {fmtDate(o.start_date)} ·{" "}
                            {ageLabel(o.minimum_age, o.maximum_age)}
                          </p>
                        </div>
                        <div className="structure-offer-actions">
                          <button
                            className="btn btn-dark"
                            onClick={() => setViewing(o)}
                          >
                            Candidatures ({o.applicationCount})
                          </button>
                          <button
                            className="btn btn-outline"
                            onClick={() => setEditing(o)}
                          >
                            Modifier
                          </button>
                          {o.status === "published" ? (
                            <>
                              <Link
                                className="btn btn-outline"
                                to={`/opportunites/${o.slug}`}
                              >
                                Voir l’offre
                              </Link>
                              <button
                                className="btn btn-outline"
                                onClick={() => setStatus(o, "closed")}
                              >
                                Clôturer
                              </button>
                            </>
                          ) : (
                            <button
                              className="btn btn-outline"
                              onClick={() => setStatus(o, "published")}
                            >
                              {o.status === "draft" ? "Publier" : "Rouvrir"}
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {editing && org && (
        <Modal
          title={editing === "new" ? "Publier une opportunité" : "Modifier l’opportunité"}
          onClose={() => setEditing(null)}
        >
          <OpportunityForm
            orgId={org.id}
            defaultSportId={org.sport_id}
            defaultRegionId={org.region_id}
            defaultCity={org.city}
            existing={editing === "new" ? null : editing}
            onSaved={(published) => {
              setEditing(null);
              setMessage(
                published
                  ? "Opportunité publiée : elle est visible sur la page Opportunités."
                  : "Brouillon enregistré.",
              );
              invalidateOpportunities();
              loadOffers();
            }}
          />
        </Modal>
      )}

      {viewing && (
        <Modal
          title={`Candidatures · ${viewing.title}`}
          onClose={() => {
            setViewing(null);
            loadOffers();
          }}
        >
          <Applicants opportunity={viewing} />
        </Modal>
      )}
    </div>
  );
}

function Applicants({ opportunity }: { opportunity: MyOpportunity }) {
  const [list, setList] = useState<Applicant[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    opportunityService.listApplicationsFor(opportunity.id).then(setList);
  }, [opportunity.id]);

  const decide = async (a: Applicant, status: ApplicationStatus) => {
    setError("");
    const { error: err } = await opportunityService.setApplicationStatus(a.id, status);
    if (err) {
      setError(err);
      return;
    }
    setList((l) => (l || []).map((x) => (x.id === a.id ? { ...x, status } : x)));
  };

  if (list === null) return <p>Chargement…</p>;
  if (!list.length)
    return <p>Aucune candidature pour le moment. Vous serez prévenu par e-mail.</p>;
  return (
    <div className="applicants">
      <p className="demo-note">
        Le talent est prévenu par e-mail quand vous le présélectionnez,
        l’invitez ou ne retenez pas sa candidature. À partir de « Présélectionnée »,
        il voit les coordonnées de contact de votre structure (onglet Ma
        structure).
      </p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {list.map((a) => (
        <article className="applicant" key={a.id}>
          <div>
            <h3>
              {a.talentSlug ? (
                <Link to={`/talents/${a.talentSlug}`} target="_blank">
                  {a.talentName}
                </Link>
              ) : (
                a.talentName
              )}
            </h3>
            <p>
              {[a.sport, a.age !== null ? `${a.age} ans` : "", a.city]
                .filter(Boolean)
                .join(" · ")}
              {a.isMinor && (
                <span className="org-badge"> Mineur · passer par le représentant légal</span>
              )}
            </p>
            {a.message && <blockquote>{a.message}</blockquote>}
            <small>Reçue le {new Date(a.submitted_at).toLocaleDateString("fr-FR")}</small>
          </div>
          <label>
            Statut
            <select
              value={a.status}
              disabled={a.status === "withdrawn"}
              onChange={(e) => decide(a, e.target.value as ApplicationStatus)}
            >
              {(a.status === "withdrawn" ? ["withdrawn" as const] : DECISIONS).map(
                (s) => (
                  <option key={s} value={s}>
                    {APPLICATION_STATUS_LABEL[s]}
                  </option>
                ),
              )}
            </select>
          </label>
        </article>
      ))}
    </div>
  );
}

function OrganizationForm({
  existing,
  onSaved,
}: {
  existing: OrganizationRow | null;
  onSaved: () => void;
}) {
  const { user } = useAuth();
  const { sports, regions } = useLookups();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const d = new FormData(e.currentTarget);
    const text = (k: string) => String(d.get(k) || "").trim();
    setSaving(true);
    setError("");
    const { error: err } = await opportunityService.saveMyOrganization(
      user.id,
      existing,
      {
        name: text("name"),
        organization_type: text("type"),
        description: text("description") || "Présentation à compléter.",
        sport_id: text("sport") || null,
        region_id: text("region"),
        city: text("city"),
        professional_email: text("email") || null,
        professional_phone: text("phone") || null,
        website_url: text("website") || null,
      },
    );
    setSaving(false);
    if (err) {
      setError(err);
      return;
    }
    onSaved();
  };
  return (
    <form onSubmit={submit} className="structure-form">
      <label>
        Nom de la structure
        <input name="name" required maxLength={120} defaultValue={existing?.name} />
      </label>
      <label>
        Type
        <select name="type" defaultValue={existing?.organization_type || "Club"}>
          {ORGANIZATION_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Discipline principale
        <select name="sport" defaultValue={existing?.sport_id || ""} key={sports.length}>
          <option value="">Plusieurs disciplines</option>
          {sports.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Région
        <select name="region" required defaultValue={existing?.region_id || ""} key={regions.length}>
          <option value="">Choisir</option>
          {regions.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Ville
        <input name="city" required defaultValue={existing?.city} />
      </label>
      <label>
        Présentation
        <textarea
          name="description"
          rows={4}
          maxLength={2000}
          defaultValue={
            existing?.description === "Présentation à compléter."
              ? ""
              : existing?.description
          }
          placeholder="Histoire, catégories encadrées, encadrement, installations…"
        />
      </label>
      <label>
        E-mail de contact (communiqué aux talents présélectionnés)
        <input name="email" type="email" defaultValue={existing?.professional_email || ""} />
      </label>
      <label>
        Téléphone de contact (communiqué aux talents présélectionnés)
        <input name="phone" type="tel" defaultValue={existing?.professional_phone || ""} />
      </label>
      <label>
        Site internet
        <input name="website" type="url" placeholder="https://…" defaultValue={existing?.website_url || ""} />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn-green" type="submit" disabled={saving}>
        {saving ? "Enregistrement…" : "Enregistrer"} <Icon />
      </button>
    </form>
  );
}

function OpportunityForm({
  orgId,
  existing,
  defaultSportId,
  defaultRegionId,
  defaultCity,
  onSaved,
}: {
  orgId: string;
  existing: OpportunityRow | null;
  defaultSportId: string | null;
  defaultRegionId: string;
  defaultCity: string;
  onSaved: (published: boolean) => void;
}) {
  const { sports, regions } = useLookups();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = (k: string) => String(d.get(k) || "").trim();
    const num = (k: string) => (text(k) ? Number(text(k)) : null);
    const publish =
      (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") !== "draft";
    const minAge = num("min_age");
    const maxAge = num("max_age");
    if (minAge && maxAge && minAge > maxAge) {
      setError("L’âge minimum dépasse l’âge maximum.");
      return;
    }
    setSaving(true);
    setError("");
    const { error: err } = await opportunityService.saveOpportunity(orgId, existing, {
      type: text("type"),
      title: text("title"),
      sport_id: text("sport"),
      region_id: text("region"),
      city: text("city"),
      start_date: text("start"),
      end_date: text("end") || null,
      application_deadline: text("deadline") || null,
      minimum_age: minAge,
      maximum_age: maxAge,
      places: num("places"),
      description: text("description"),
      status: publish ? "published" : existing?.status === "published" ? "published" : "draft",
    });
    setSaving(false);
    if (err) {
      setError(err);
      return;
    }
    onSaved(publish);
  };

  return (
    <form onSubmit={submit} className="structure-form">
      <label>
        Type
        <select name="type" defaultValue={existing?.type || "Détection"}>
          {OPPORTUNITY_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Titre
        <input
          name="title"
          required
          maxLength={120}
          defaultValue={existing?.title}
          placeholder="Ex. Détection U17 – saison 2027"
        />
      </label>
      <label>
        Discipline
        <select
          name="sport"
          required
          defaultValue={existing?.sport_id || defaultSportId || ""}
          key={`s${sports.length}`}
        >
          <option value="">Choisir</option>
          {sports.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Région
        <select
          name="region"
          required
          defaultValue={existing?.region_id || defaultRegionId}
          key={`r${regions.length}`}
        >
          <option value="">Choisir</option>
          {regions.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Ville / lieu
        <input name="city" required defaultValue={existing?.city || defaultCity} />
      </label>
      <div className="form-grid">
        <label>
          Date
          <input
            name="start"
            type="date"
            required
            min={existing ? undefined : today}
            defaultValue={existing?.start_date}
          />
        </label>
        <label>
          Fin (facultatif)
          <input name="end" type="date" defaultValue={existing?.end_date || ""} />
        </label>
      </div>
      <label>
        Candidatures jusqu’au (facultatif)
        <input
          name="deadline"
          type="date"
          defaultValue={existing?.application_deadline || ""}
        />
      </label>
      <div className="form-grid">
        <label>
          Âge minimum
          <input name="min_age" type="number" min={5} max={60} defaultValue={existing?.minimum_age ?? ""} />
        </label>
        <label>
          Âge maximum
          <input name="max_age" type="number" min={5} max={60} defaultValue={existing?.maximum_age ?? ""} />
        </label>
      </div>
      <label>
        Nombre de places (facultatif)
        <input name="places" type="number" min={1} max={10000} defaultValue={existing?.places ?? ""} />
      </label>
      <label>
        Description
        <textarea
          name="description"
          required
          minLength={30}
          maxLength={4000}
          rows={6}
          defaultValue={existing?.description}
          placeholder="Déroulé, profils recherchés, encadrement, ce qu’il faut apporter… La participation doit rester gratuite."
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="moderation-actions">
        <button className="btn btn-green" type="submit" value="publish" disabled={saving}>
          {saving ? "Enregistrement…" : existing?.status === "published" ? "Enregistrer" : "Publier"}{" "}
          <Icon />
        </button>
        {existing?.status !== "published" && (
          <button className="btn btn-outline" type="submit" value="draft" disabled={saving}>
            Enregistrer en brouillon
          </button>
        )}
      </div>
    </form>
  );
}
