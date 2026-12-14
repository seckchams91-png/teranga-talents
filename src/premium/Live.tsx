import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { lookupService, Lookup } from "../services/lookupService";
import {
  opportunityService,
  ORGANIZATION_TYPES,
  OrganizationRow,
} from "../services/opportunityService";
import { OpportunityCard } from "./cards";
import { useOpportunities } from "./Opportunities";
import { Icon } from "./ui";
import marketImage from "../../assets/market-editorial.webp";
import { normalizeSearch } from "./Search";
import { useVideoFeed } from "./useTalents";
import { ReportButton, useBlockedIds } from "./Safety";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

// ---------------------------------------------------------------- données
let orgCache: OrganizationRow[] | null = null;

export function useOrganizations() {
  const [orgs, setOrgs] = useState<OrganizationRow[] | null>(orgCache);
  useEffect(() => {
    if (orgCache) return;
    opportunityService.listOrganizationsForAdmin().then((l) => {
      orgCache = l;
      setOrgs(l);
    });
  }, []);
  return orgs;
}

function useLookupNames() {
  const [sports, setSports] = useState<Lookup[]>([]);
  const [regions, setRegions] = useState<Lookup[]>([]);
  useEffect(() => {
    lookupService.getSports().then(setSports);
    lookupService.getRegions().then(setRegions);
  }, []);
  const name = (list: Lookup[], id?: string | null) =>
    list.find((x) => x.id === id)?.name || "";
  return {
    sportName: (id?: string | null) => name(sports, id),
    regionName: (id?: string | null) => name(regions, id),
  };
}

const initials = (s: string) =>
  s
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function VerifiedBadge({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="org-badge org-badge-verified">
      <Icon name="check" size={14} /> Structure vérifiée
    </span>
  ) : (
    <span className="org-badge">Structure non vérifiée</span>
  );
}

export function RealStructureCard({ org }: { org: OrganizationRow }) {
  const { sportName, regionName } = useLookupNames();
  return (
    <article className="structure-card">
      <div className="structure-card-top">
        <span className="structure-logo" aria-hidden="true">
          {initials(org.name)}
        </span>
        <span className="structure-type">{org.organization_type}</span>
      </div>
      <h3>{org.name}</h3>
      <p>
        <Icon name="pin" size={15} />
        {org.city}
        {regionName(org.region_id) ? ` · ${regionName(org.region_id)}` : ""}
      </p>
      {org.sport_id && (
        <div className="structure-sports">
          <span>{sportName(org.sport_id)}</span>
        </div>
      )}
      <small className="structure-trust">
        <VerifiedBadge verified={org.verification_status === "verified"} />
      </small>
      <Link className="card-link" to={`/structure/${org.slug}`}>
        Découvrir la structure <Icon size={18} />
      </Link>
    </article>
  );
}

function Banner({
  eyebrow,
  title,
  accent,
  text,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
}) {
  return (
    <div className="page-banner">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>
          {title}
          <br />
          <em>{accent}</em>
        </h1>
        <p>{text}</p>
      </div>
    </div>
  );
}

// ------------------------------------------------------------- structures
export function Structures() {
  const orgs = useOrganizations();
  const [params, setParams] = useSearchParams();
  const update = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    value ? p.set(key, value) : p.delete(key);
    setParams(p, { replace: true });
  };
  const list = (orgs || []).filter(
    (o) =>
      (!params.get("q") ||
        normalizeSearch(`${o.name} ${o.city}`).includes(
          normalizeSearch(params.get("q")!),
        )) &&
      (!params.get("type") || o.organization_type === params.get("type")) &&
      (!params.get("city") || o.city === params.get("city")),
  );
  return (
    <div className="premium inner-page">
      <Banner
        eyebrow="Là où le talent grandit"
        title="CLUBS & ACADÉMIES."
        accent="LES BELLES TRAJECTOIRES."
        text="Les structures inscrites sur Teranga Talents, leurs disciplines et leurs opportunités."
      />
      <div className="container search-content">
        <div className="search-bar">
          <Icon name="search" />
          <input
            aria-label="Rechercher une structure"
            placeholder="Un nom, une ville…"
            value={params.get("q") || ""}
            onChange={(e) => update("q", e.target.value)}
          />
        </div>
        <div className="primary-filters">
          {[
            ["type", "Type", ORGANIZATION_TYPES],
            ["city", "Ville", [...new Set((orgs || []).map((o) => o.city))]],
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
        </div>
        {orgs === null ? (
          <p>Chargement…</p>
        ) : list.length ? (
          <div className="structure-grid">
            {list.map((o) => (
              <RealStructureCard org={o} key={o.id} />
            ))}
          </div>
        ) : (
          <div className="account-panel">
            <h2>
              {orgs.length
                ? "Aucune structure avec ces critères."
                : "Les premières structures arrivent."}
            </h2>
            <p>
              Club, académie ou centre de formation ? Référencez votre
              structure pour publier vos détections et recevoir des
              candidatures.
            </p>
            <Link className="btn btn-green" to="/inscription?role=organization">
              Référencer ma structure <Icon />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function StructureProfile() {
  const { slug } = useParams();
  const [org, setOrg] = useState<OrganizationRow | null | undefined>(undefined);
  const { opportunities } = useOpportunities();
  const { sportName, regionName } = useLookupNames();
  useEffect(() => {
    if (slug) opportunityService.getOrganizationBySlug(slug).then(setOrg);
  }, [slug]);
  if (org === undefined)
    return (
      <div className="premium inner-page container not-found">
        <p>Chargement…</p>
      </div>
    );
  if (!org)
    return (
      <div className="premium inner-page container not-found">
        <h1>Cette structure n’est pas référencée.</h1>
        <Link className="btn btn-dark" to="/structures">
          Voir les structures <Icon />
        </Link>
      </div>
    );
  const offers = opportunities.filter((o) => o.organizationId === org.id);
  const description =
    org.description === "Présentation à compléter." ? "" : org.description;
  return (
    <div className="premium inner-page">
      <div className="container detail-content">
        <Link to="/structures" className="back-link">
          ← Toutes les structures
        </Link>
        <div className="opportunity-detail-header">
          <span className="opportunity-type">{org.organization_type}</span>
          <p className="eyebrow">
            {[sportName(org.sport_id), org.city, regionName(org.region_id)]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h1>{org.name}</h1>
          <p>
            <VerifiedBadge verified={org.verification_status === "verified"} />
          </p>
        </div>
        <div className="profile-block">
          <h2>Présentation</h2>
          <p className="opportunity-description">
            {description || "Cette structure n’a pas encore rédigé sa présentation."}
          </p>
          {org.website_url && /^https?:\/\//.test(org.website_url) && (
            <a
              className="text-link"
              href={org.website_url}
              target="_blank"
              rel="noreferrer noopener"
            >
              Site internet <Icon size={16} />
            </a>
          )}
        </div>
        <div className="related-talents">
          <h2>SES OPPORTUNITÉS.</h2>
          {offers.length ? (
            <div className="opportunity-grid">
              {offers.map((o) => (
                <OpportunityCard key={o.uuid} opportunity={o} />
              ))}
            </div>
          ) : (
            <p>Aucune opportunité ouverte pour le moment.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------- agenda sportif
export function Events() {
  const { opportunities, loading } = useOpportunities();
  const upcoming = opportunities.filter((o) => o.statut !== "Terminée");
  return (
    <div className="premium inner-page">
      <Banner
        eyebrow="Sur tous les terrains"
        title="AGENDA SPORTIF."
        accent="LE SPORT SE VIT ENSEMBLE."
        text="Détections, essais, tournois et stages publiés par les structures, par date."
      />
      <div className="container search-content">
        {loading ? (
          <p>Chargement…</p>
        ) : upcoming.length ? (
          <div className="opportunity-grid">
            {upcoming.map((o) => (
              <OpportunityCard key={o.uuid} opportunity={o} />
            ))}
          </div>
        ) : (
          <div className="account-panel">
            <h2>Aucun rendez-vous à venir pour le moment.</h2>
            <p>
              Les détections et tournois publiés par les clubs apparaîtront
              ici.
            </p>
            <Link className="btn btn-dark" to="/opportunites">
              Voir les opportunités <Icon />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------- vidéos publiées
// Toutes les vidéos publiées, toutes disciplines, la plus récente d’abord.
const PAGE = 12;
export function VideoWall() {
  const { videos: all, loading } = useVideoFeed();
  const blocked = useBlockedIds();
  const videos = all.filter((v) => !v.talent.userId || !blocked.has(v.talent.userId));
  const [shown, setShown] = useState(PAGE);
  if (loading) return <p role="status">Chargement des vidéos…</p>;
  if (!videos.length)
    return (
      <div className="account-panel">
        <h2>Les premières vidéos arrivent.</h2>
        <p>Filme ton entraînement, ton match ou ta compétition et publie-le depuis ton espace.</p>
        <Link className="btn btn-green" to="/dashboard?tab=videos">
          Publier ma vidéo <Icon />
        </Link>
      </div>
    );
  return (
    <>
      <div className="video-embeds">
        {videos.slice(0, shown).map((v) => (
          <figure key={v.id}>
            <div className="video-frame">
              {v.kind === "file" ? (
                <video controls playsInline preload="metadata" src={v.src} poster={v.poster} aria-label={v.title} />
              ) : (
                <iframe
                  src={v.src}
                  title={v.title}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
            </div>
            <figcaption>
              <span>{v.title}</span>
              <Link to={`/talents/${v.talent.slug}`}>
                {v.talent.name}
                {v.talent.sport && ` · ${v.talent.sport}`}
              </Link>
              <ReportButton type="video" targetId={v.id} label={`${v.title} — ${v.talent.name}`} />
            </figcaption>
          </figure>
        ))}
      </div>
      {videos.length > shown && (
        <button className="btn btn-dark video-more" onClick={() => setShown(shown + PAGE)}>
          Voir plus de vidéos <Icon />
        </button>
      )}
    </>
  );
}

// --------------------------------------------------- bientôt disponible
// Ce qui arrive sur le Sport Market (panneaux de l'image market-editorial).
const COMING: [string, string, number][] = [
  ["Équipement", "Chaussures, maillots et tenues des boutiques partenaires.", 0],
  ["Matériel", "Ballons, filets et accessoires pour l’entraînement.", 1],
  ["Coachs & préparateurs", "Préparation physique, coaching individuel, suivi.", 2],
  ["Vidéo & médias", "Vidéastes pour filmer tes matchs et tes highlights.", 3],
];

export function ComingSoon({
  title,
  accent,
  text,
}: {
  title: string;
  accent: string;
  text: string;
}) {
  return (
    <div className="premium inner-page coming-soon-page">
      <div className="container coming-soon">
        <p className="eyebrow">Bientôt disponible</p>
        <h1>
          {title}
          <br />
          <em>{accent}</em>
        </h1>
        <p className="coming-soon-lead">{text}</p>
        <div className="coming-soon-actions">
          <Link className="btn btn-green" to="/partenaires">
            Devenir partenaire <Icon />
          </Link>
          <Link className="btn btn-outline" to="/">
            Retour à l’accueil
          </Link>
        </div>
        <h2 className="coming-soon-subtitle">Ce qui arrive</h2>
        <ul className="coming-soon-grid">
          {COMING.map(([name, detail, panel]) => (
            <li key={name}>
              <span
                className="coming-soon-visual"
                aria-hidden="true"
                style={{ backgroundImage: `url(${marketImage})`, backgroundPosition: `${(panel * 100) / 3}% 50%` }}
              />
              <strong>{name}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export const Marketplace = () => (
  <ComingSoon
    title="TERANGA SPORT MARKET."
    accent="ARRIVE BIENTÔT."
    text="Équipement, services, coachs et préparateurs : le marketplace ouvrira avec nos premiers partenaires. Boutique, marque ou professionnel du sport ? Rejoignez-nous dès maintenant."
  />
);

export const Shops = () => (
  <ComingSoon
    title="LES BOUTIQUES."
    accent="ARRIVENT BIENTÔT."
    text="Les boutiques partenaires de Teranga Talents seront présentées ici dès leur ouverture."
  />
);

// ------------------------------------------------- vidéos sport (YouTube)
// Dernières vidéos des chaînes officielles (FIFA, NBA, UEFA…). Miniature
// d'abord ; le lecteur YouTube (sans cookie) ne se charge qu'au clic.
interface SportVideo { video_id: string; title: string; channel: string; published_at: string }

export function SportVideos() {
  const [list, setList] = useState<SportVideo[] | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [shown, setShown] = useState(8);
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return setList([]);
    (supabase as any)
      .from("sport_videos")
      .select("video_id, title, channel, published_at")
      .order("published_at", { ascending: false })
      .limit(48)
      .then(({ data }: { data: SportVideo[] | null }) => setList(data || []));
  }, []);
  if (!list || list.length === 0) return null;
  return (
    <>
      <div className="video-embeds sport-videos">
        {list.slice(0, shown).map((v) => (
          <figure key={v.video_id}>
            <div className="video-frame">
              {playing === v.video_id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.video_id}?autoplay=1&rel=0`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <button type="button" className="yt-thumb" onClick={() => setPlaying(v.video_id)} aria-label={`Lire : ${v.title}`}>
                  <img src={`https://i.ytimg.com/vi/${v.video_id}/hqdefault.jpg`} alt="" loading="lazy" referrerPolicy="no-referrer" />
                  <span className="yt-play" aria-hidden="true">▶</span>
                </button>
              )}
            </div>
            <figcaption>
              <span>{v.title}</span>
              <small>
                {v.channel} · {new Date(v.published_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
              </small>
            </figcaption>
          </figure>
        ))}
      </div>
      {list.length > shown && (
        <button className="btn btn-dark video-more" onClick={() => setShown(shown + 8)}>
          Plus de vidéos sport <Icon />
        </button>
      )}
    </>
  );
}

// ------------------------------------------------------------ page Vidéos
// Uniquement des vidéos : celles des talents, puis les vidéos sport.
export function VideosPage() {
  return (
    <div className="premium inner-page videos-page">
      <Banner
        eyebrow="Vidéos"
        title="LE TALENT"
        accent="EN MOUVEMENT."
        text="Les vidéos publiées par les talents, puis les temps forts du football et du basket."
      />
      <div className="container search-content">
        <section className="feed-section">
          <h2>Les vidéos des talents</h2>
          <VideoWall />
        </section>
        <section className="feed-section">
          <h2>Les vidéos sport du moment</h2>
          <SportVideos />
        </section>
      </div>
    </div>
  );
}
