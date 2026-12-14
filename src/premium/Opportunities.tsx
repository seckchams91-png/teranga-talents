import { FormEvent, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { SPORTS } from "./data";
import { OpportunityCard } from "./cards";
import { EmptyState, Icon, Modal } from "./ui";
import { normalizeSearch } from "./Search";
import { useSaved } from "../context/SavedContext";
import { useAuth } from "../context/AuthContext";
import { isSupabaseConfigured } from "../lib/supabase";
import {
  LiveOpportunity,
  OPPORTUNITY_TYPES,
  opportunityService,
} from "../services/opportunityService";

// Offres publiées, partagées entre les pages (cache mémoire, rechargé après
// une publication ou une modification).
let cached: LiveOpportunity[] | null = null;
let pending: Promise<LiveOpportunity[]> | null = null;

export function invalidateOpportunities() {
  cached = null;
  pending = null;
}

function loadOpportunities(): Promise<LiveOpportunity[]> {
  if (cached) return Promise.resolve(cached);
  if (!pending)
    pending = opportunityService
      .listPublished()
      .catch(() => [])
      .then((list) => (cached = list));
  return pending;
}

export function useOpportunities() {
  const [list, setList] = useState<LiveOpportunity[]>(cached || []);
  const [loading, setLoading] = useState(isSupabaseConfigured && !cached);
  useEffect(() => {
    let alive = true;
    loadOpportunities().then((l) => {
      if (!alive) return;
      setList(l);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);
  return { opportunities: list, loading };
}

/** Liste simple (sans état de chargement) pour les autres écrans. */
export function useAllOpportunities() {
  return useOpportunities().opportunities;
}

export function Opportunities() {
  const { opportunities, loading } = useOpportunities();
  const { loggedIn, role } = useAuth();
  const [params, setParams] = useSearchParams();
  const { savedOpportunityIds } = useSaved();
  const update = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    value ? p.set(key, value) : p.delete(key);
    setParams(p, {
      replace: true,
    });
  };
  const result = opportunities.filter(
    (o) =>
      (!params.get("q") ||
        normalizeSearch(
          `${o.titre} ${o.structure} ${o.sport} ${o.ville}`,
        ).includes(normalizeSearch(params.get("q")!))) &&
      (!params.get("sport") || o.sport === params.get("sport")) &&
      (!params.get("type") || o.type === params.get("type")) &&
      (!params.get("city") || o.ville === params.get("city")) &&
      (!params.get("saved") || savedOpportunityIds.includes(o.id)),
  );
  const publishLink =
    loggedIn && role === "organization"
      ? "/dashboard/structure"
      : "/inscription?role=organization";
  return (
    <div className="premium inner-page">
      <div className="page-banner">
        <div className="container">
          <p className="eyebrow">Le bon moment. La bonne rencontre.</p>
          <h1>
            UNE OPPORTUNITÉ.
            <br />
            <em>UN NOUVEAU DÉPART.</em>
          </h1>
          <p>
            Détections, essais, recrutement et programmes. Prépare ta prochaine
            étape.
          </p>
        </div>
      </div>
      <div className="container search-content">
        <div className="search-bar">
          <Icon name="search" />
          <input
            aria-label="Rechercher une opportunité"
            placeholder="Une discipline, une ville, une structure…"
            value={params.get("q") || ""}
            onChange={(e) => update("q", e.target.value)}
          />
        </div>
        <div className="primary-filters">
          {[
            ["sport", "Discipline", SPORTS.map((s) => s.name)],
            ["type", "Type d’opportunité", OPPORTUNITY_TYPES],
            ["city", "Ville", [...new Set(opportunities.map((o) => o.ville))]],
          ].map(([key, label, options]) => (
            <label className="filter-field" key={key as string}>
              {label as string}
              <select
                aria-label={label as string}
                value={params.get(key as string) || ""}
                onChange={(e) => update(key as string, e.target.value)}
              >
                <option value="">Tous</option>
                {(options as string[]).map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          ))}
          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={params.has("saved")}
              onChange={(e) => update("saved", e.target.checked ? "true" : "")}
            />
            Mes offres enregistrées
          </label>
        </div>
        <div className="results-toolbar">
          <p aria-live="polite">
            <strong>{result.length}</strong>{" "}
            {result.length > 1 ? "opportunités" : "opportunité"}
          </p>
          <button className="reset-link" onClick={() => setParams({})}>
            Réinitialiser
          </button>
        </div>
        {loading ? (
          <p>Chargement des opportunités…</p>
        ) : result.length ? (
          <div className="opportunity-grid">
            {result.map((o) => (
              <OpportunityCard key={o.uuid} opportunity={o} />
            ))}
          </div>
        ) : opportunities.length ? (
          <EmptyState
            title="Aucune opportunité avec ces critères."
            onReset={() => setParams({})}
          />
        ) : (
          <div className="account-panel">
            <h2>Les premières opportunités arrivent.</h2>
            <p>
              Clubs, académies et centres de formation publient ici leurs
              détections, essais et recrutements.
            </p>
            <Link className="btn btn-green" to={publishLink}>
              Publier une opportunité <Icon />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function OpportunityDetail() {
  const { opportunities, loading } = useOpportunities();
  const { slug } = useParams();
  const opp = opportunities.find((o) => o.slug === slug);
  const { loggedIn, role, user, currentTalent } = useAuth();
  const { isOpportunitySaved, toggleSaveOpportunity } = useSaved();
  const [modal, setModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [applied, setApplied] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!opp || !user || role !== "talent") return;
    opportunityService
      .appliedOpportunityIds(user.id)
      .then((ids) => setApplied(ids.includes(opp.uuid)));
  }, [opp, user, role]);

  if (!opp && loading)
    return (
      <div className="premium inner-page container not-found">
        <p>Chargement de l’offre…</p>
      </div>
    );
  if (!opp)
    return (
      <div className="premium inner-page container not-found">
        <h1>Cette opportunité n’est pas disponible.</h1>
        <Link className="btn btn-dark" to="/opportunites">
          Voir les opportunités <Icon />
        </Link>
      </div>
    );
  const closed = opp.statut === "Terminée";

  const apply = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const form = new FormData(e.currentTarget);
    setSending(true);
    setError("");
    const { error: err } = await opportunityService.apply(
      user.id,
      opp.uuid,
      String(form.get("message") || ""),
    );
    setSending(false);
    if (err) {
      setError(err);
      return;
    }
    setApplied(true);
    setSuccess(true);
  };

  return (
    <div className="premium inner-page">
      <div className="container detail-content">
        <Link to="/opportunites" className="back-link">
          ← Toutes les opportunités
        </Link>
        <div className="opportunity-detail-header">
          <span className="opportunity-type">{opp.type}</span>
          <p className="eyebrow">
            {opp.sport} · {opp.ville}
          </p>
          <h1>{opp.titre}</h1>
          <p>
            {opp.structure}{" "}
            {opp.verified ? (
              <span className="org-badge org-badge-verified">
                <Icon name="check" size={14} /> Structure vérifiée
              </span>
            ) : (
              <span className="org-badge">Structure non vérifiée</span>
            )}
          </p>
        </div>
        <div className="detail-layout">
          <div>
            <div className="profile-block">
              <h2>Montre ce que tu sais faire.</h2>
              <p className="opportunity-description">{opp.description}</p>
            </div>
            <div className="profile-block">
              <h3>Un parcours encadré</h3>
              <p>
                Ta candidature est transmise à la structure avec ton passeport
                sportif. Tes coordonnées privées ne sont jamais communiquées.
                Pour les mineurs, l’accompagnement du représentant légal est
                obligatoire.
              </p>
              {!opp.verified && (
                <p>
                  Cette structure n’a pas encore été vérifiée par l’équipe
                  Teranga Talents. Ne verse jamais d’argent pour participer à
                  une détection ou un essai.
                </p>
              )}
            </div>
          </div>
          <aside className="opportunity-aside">
            <p className="eyebrow">L’essentiel</p>
            {[
              ["Discipline", opp.sport],
              ["Lieu", `${opp.ville}${opp.region ? ` · ${opp.region}` : ""}`],
              ["Âge", opp.age],
              ["Date", opp.date],
              ["Candidature avant le", opp.dateLimite || "Non précisée"],
              ["Places", opp.places ? String(opp.places) : "Non précisées"],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
            <button
              className="btn btn-green"
              disabled={applied || closed}
              onClick={() => setModal(true)}
            >
              {closed
                ? "Offre terminée"
                : applied
                  ? "Candidature envoyée ✓"
                  : "Postuler"}
              <Icon size={18} />
            </button>
            <button
              className="btn btn-outline"
              onClick={() => toggleSaveOpportunity(opp.id)}
              aria-pressed={isOpportunitySaved(opp.id)}
            >
              <Icon name="heart" size={18} />
              {isOpportunitySaved(opp.id)
                ? "Offre enregistrée"
                : "Enregistrer l’offre"}
            </button>
          </aside>
        </div>
        {opportunities.length > 1 && (
          <div className="related-talents">
            <h2>D’AUTRES PORTES À OUVRIR.</h2>
            <div className="opportunity-grid">
              {opportunities
                .filter((o) => o.uuid !== opp.uuid)
                .slice(0, 3)
                .map((o) => (
                  <OpportunityCard key={o.uuid} opportunity={o} />
                ))}
            </div>
          </div>
        )}
      </div>
      {modal && (
        <Modal
          title={
            success ? "Candidature envoyée !" : "Prépare ta prochaine étape."
          }
          onClose={() => setModal(false)}
        >
          {success ? (
            <>
              <p>
                {opp.structure} a reçu ta candidature et ton passeport sportif.
                Suis son avancement dans ton espace, rubrique « Mes
                candidatures ».
              </p>
              <Link className="btn btn-green" to="/dashboard?tab=candidatures">
                Voir mes candidatures <Icon />
              </Link>
            </>
          ) : !loggedIn ? (
            <>
              <p>Connecte-toi avec ton profil sportif pour postuler.</p>
              <Link
                className="btn btn-green"
                to={`/connexion?next=${encodeURIComponent(window.location.pathname)}`}
              >
                Se connecter <Icon />
              </Link>
            </>
          ) : role !== "talent" ? (
            <>
              <p>
                Les candidatures sont réservées aux comptes sportifs. Les
                structures et professionnels peuvent consulter et enregistrer
                les offres.
              </p>
              <button className="btn btn-dark" onClick={() => setModal(false)}>
                Compris
              </button>
            </>
          ) : (
            <form onSubmit={apply}>
              <p>
                {opp.titre} · {opp.structure}
              </p>
              <label>
                Pourquoi cette opportunité ?
                <textarea
                  required
                  minLength={15}
                  maxLength={1500}
                  name="message"
                  rows={4}
                  placeholder="Ton parcours, ton ambition et ce que tu souhaites montrer…"
                />
              </label>
              {currentTalent.mineur && (
                <label className="form-check">
                  <input required type="checkbox" />
                  Mon représentant légal est informé et accompagne cette
                  candidature.
                </label>
              )}
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button className="btn btn-green" type="submit" disabled={sending}>
                {sending ? "Envoi…" : "Envoyer ma candidature"}{" "}
                <Icon size={18} />
              </button>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
