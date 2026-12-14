import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { Icon } from "./ui";

interface NewsItem {
  id: number;
  link: string;
  title: string;
  summary: string | null;
  image_url: string | null;
  source: string;
  category: "senegal" | "football" | "monde";
  published_at: string;
}

const FILTERS = [
  ["tout", "Tout"],
  ["senegal", "Sénégal"],
  ["football", "Football"],
  ["monde", "Monde"],
] as const;
const LABEL: Record<NewsItem["category"], string> = {
  senegal: "Sénégal",
  football: "Football",
  monde: "Monde",
};

interface Fixture {
  id: number;
  competition_name: string;
  utc_date: string;
  status: string;
  home_name: string;
  home_crest: string | null;
  away_name: string;
  away_crest: string | null;
  home_score: number | null;
  away_score: number | null;
  derby: string | null;
}

const LIVE = ["IN_PLAY", "PAUSED", "LIVE"];
const shortName = (n: string) => n.replace(/\b(FC|CF|AFC|SC|AS|SL|OSC|OGC|SS|AC)\b\.?/g, "").replace(/\s+/g, " ").trim();
const dayLabel = (iso: string) => {
  const d = new Date(iso);
  const diff = Math.round((new Date(d.toDateString()).getTime() - new Date(new Date().toDateString()).getTime()) / 864e5);
  if (diff === 0) return "Aujourd’hui";
  if (diff === 1) return "Demain";
  if (diff === -1) return "Hier";
  const label = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  return label.charAt(0).toUpperCase() + label.slice(1);
};
const hour = (iso: string) => new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Dakar" });

function Team({ name, crest }: { name: string; crest: string | null }) {
  return (
    <span className="fixture-team">
      {crest ? <img src={crest} alt="" loading="lazy" referrerPolicy="no-referrer" /> : <i aria-hidden="true" />}
      {shortName(name)}
    </span>
  );
}

function Score({ f }: { f: Fixture }) {
  if (f.status === "FINISHED" || LIVE.includes(f.status))
    return (
      <b className={LIVE.includes(f.status) ? "fixture-score live" : "fixture-score"}>
        {f.home_score ?? 0} – {f.away_score ?? 0}
        {LIVE.includes(f.status) && <small>En direct</small>}
      </b>
    );
  if (f.status === "POSTPONED") return <b className="fixture-score">Reporté</b>;
  return <b className="fixture-score">{hour(f.utc_date)}</b>;
}

// Calendrier : derbys à venir en avant, puis tous les matchs jour par jour.
// Championnats dans l'ordre d'affichage, avec leur nom en français.
const COMPETITIONS: Record<string, string> = {
  CL: "Ligue des champions",
  PL: "Premier League (Angleterre)",
  PD: "Liga (Espagne)",
  SA: "Serie A (Italie)",
  BL1: "Bundesliga (Allemagne)",
  FL1: "Ligue 1 (France)",
  PPL: "Liga Portugal",
  DED: "Eredivisie (Pays-Bas)",
  ELC: "Championship (Angleterre)",
  WC: "Coupe du monde",
  EC: "Euro",
};
const PER_COMPETITION = 8;

function Fixtures() {
  const [list, setList] = useState<(Fixture & { competition_code: string; competition_emblem: string | null })[] | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return setList([]);
    (supabase as any)
      .from("fixtures")
      .select("id, competition_code, competition_name, competition_emblem, utc_date, status, home_name, home_crest, away_name, away_crest, home_score, away_score, derby")
      .gte("utc_date", new Date(Date.now() - 864e5).toISOString())
      // Ligue 1 Sénégal affichée à part ; championnat brésilien non suivi.
      .not("competition_code", "in", "(SEN1,BSA)")
      .order("utc_date", { ascending: true })
      .limit(300)
      .then(({ data }: { data: any[] | null }) => setList(data || []));
  }, []);
  if (!list || list.length === 0) return null;
  const derbies = list.filter((f) => f.derby && f.status !== "FINISHED");
  const byComp = list.reduce<Record<string, typeof list>>((acc, f) => {
    (acc[f.competition_code] ||= []).push(f);
    return acc;
  }, {});
  const order = Object.keys(COMPETITIONS);
  const comps = Object.keys(byComp).sort(
    (a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99),
  );
  return (
    <section className="fixtures" aria-labelledby="fixtures-title">
      <h2 id="fixtures-title">Les matchs</h2>
      {derbies.length > 0 && (
        <div className="derby-grid">
          {derbies.slice(0, 6).map((f) => (
            <article key={f.id} className="derby-card">
              <small>★ {f.derby} · {f.competition_name}</small>
              <div>
                <Team name={f.home_name} crest={f.home_crest} />
                <Score f={f} />
                <Team name={f.away_name} crest={f.away_crest} />
              </div>
              <small>{dayLabel(f.utc_date)} · {hour(f.utc_date)}</small>
            </article>
          ))}
        </div>
      )}
      {comps.map((code) => {
        const games = byComp[code];
        const shown = open[code] ? games : games.slice(0, PER_COMPETITION);
        return (
          <div key={code} className="fixture-day fixture-comp-block">
            <h3>
              {games[0].competition_emblem && (
                <img src={games[0].competition_emblem} alt="" loading="lazy" referrerPolicy="no-referrer" />
              )}
              {COMPETITIONS[code] || games[0].competition_name}
            </h3>
            <ul>
              {shown.map((f) => (
                <li key={f.id} className={f.derby ? "is-derby" : ""}>
                  <span className="fixture-comp">
                    {dayLabel(f.utc_date)}
                    {f.derby && <span className="fixture-tag">{f.derby}</span>}
                  </span>
                  <Team name={f.home_name} crest={f.home_crest} />
                  <Score f={f} />
                  <Team name={f.away_name} crest={f.away_crest} />
                </li>
              ))}
            </ul>
            {games.length > PER_COMPETITION && !open[code] && (
              <button className="text-link fixture-more" onClick={() => setOpen({ ...open, [code]: true })}>
                Tous les matchs ({games.length}) <Icon size={15} />
              </button>
            )}
          </div>
        );
      })}
      <p className="news-credit">Heures de Dakar (GMT). Données : football-data.org.</p>
    </section>
  );
}

// Image du média ; si elle ne se charge pas (lien expiré, blocage), la rubrique.
function NewsImage({ src, label }: { src: string | null; label: string }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken)
    return <span className="news-card-noimg" aria-hidden="true">{label}</span>;
  return <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />;
}

// Ligue 1 sénégalaise : derniers résultats, prochains matchs, classement.
interface TableRow { rank: number; team: string; badge: string | null; played: number | null; goal_difference: number | null; points: number | null }
function SenegalLeague() {
  const [games, setGames] = useState<(Fixture & { round: string | null })[] | null>(null);
  const [table, setTable] = useState<TableRow[]>([]);
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return setGames([]);
    const sb = supabase as any;
    sb.from("fixtures")
      .select("id, competition_name, utc_date, status, home_name, home_crest, away_name, away_crest, home_score, away_score, derby, round")
      .eq("competition_code", "SEN1")
      .order("utc_date", { ascending: false })
      .limit(60)
      .then(({ data }: { data: any[] | null }) => setGames(data || []));
    sb.from("league_table")
      .select("rank, team, badge, played, goal_difference, points")
      .eq("competition_code", "SEN1")
      .order("rank")
      .then(({ data }: { data: TableRow[] | null }) => setTable(data || []));
  }, []);
  if (!games || (games.length === 0 && table.length === 0)) return null;
  const upcoming = games.filter((g) => g.status !== "FINISHED").reverse().slice(0, 8);
  const lastRound = games.find((g) => g.status === "FINISHED")?.round;
  const results = games.filter((g) => g.status === "FINISHED" && g.round === lastRound);
  const Row = ({ g }: { g: Fixture }) => (
    <li>
      <span className="fixture-comp">{dayLabel(g.utc_date)}</span>
      <Team name={g.home_name} crest={g.home_crest} />
      <Score f={g} />
      <Team name={g.away_name} crest={g.away_crest} />
    </li>
  );
  return (
    <section className="senegal-league" aria-labelledby="sen1-title">
      <h2 id="sen1-title">Ligue 1 Sénégal</h2>
      <div className="senegal-league-grid">
        <div>
          {upcoming.length > 0 && (
            <div className="fixture-day">
              <h3>Prochains matchs</h3>
              <ul>{upcoming.map((g) => <Row key={g.id} g={g} />)}</ul>
            </div>
          )}
          {results.length > 0 && (
            <div className="fixture-day">
              <h3>Résultats · {lastRound}</h3>
              <ul>{results.map((g) => <Row key={g.id} g={g} />)}</ul>
            </div>
          )}
        </div>
        {table.length > 0 && (
          <div className="fixture-day">
            <h3>Classement</h3>
            <table className="league-table">
              <thead>
                <tr><th scope="col">#</th><th scope="col">Équipe</th><th scope="col">J</th><th scope="col">Diff.</th><th scope="col">Pts</th></tr>
              </thead>
              <tbody>
                {table.map((t) => (
                  <tr key={t.rank}>
                    <td>{t.rank}</td>
                    <td><Team name={t.team} crest={t.badge} /></td>
                    <td>{t.played ?? "–"}</td>
                    <td>{t.goal_difference != null && t.goal_difference > 0 ? `+${t.goal_difference}` : t.goal_difference ?? "–"}</td>
                    <td><b>{t.points ?? "–"}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="news-credit">Données : TheSportsDB.</p>
    </section>
  );
}

const ago = (iso: string) => {
  const min = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (min < 60) return `il y a ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `il y a ${h} h`;
  return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
};

export function SportNews() {
  const [params, setParams] = useSearchParams();
  const filter = params.get("rubrique") || "tout";
  const [items, setItems] = useState<NewsItem[] | null>(null);
  const [shown, setShown] = useState(24);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return setItems([]);
    setItems(null);
    setShown(24);
    let q = (supabase as any)
      .from("news_items")
      .select("id, link, title, summary, image_url, source, category, published_at")
      .order("published_at", { ascending: false })
      .limit(120);
    if (filter !== "tout") q = q.eq("category", filter);
    q.then(({ data }: { data: NewsItem[] | null }) =>
      setItems(data || []),
    );
  }, [filter]);

  return (
    <div className="premium inner-page news-page">
      <div className="container">
        <p className="eyebrow">Actualité sport</p>
        <h1>
          TOUTE L’ACTU DU SPORT,
          <br />
          <em>DU SÉNÉGAL AU MONDE.</em>
        </h1>
        <div className="pills" aria-label="Rubriques">
          {FILTERS.map(([id, label]) => (
            <button
              key={id}
              className={filter === id ? "active" : ""}
              aria-pressed={filter === id}
              onClick={() => setParams(id === "tout" ? {} : { rubrique: id })}
            >
              {label}
            </button>
          ))}
        </div>
        {/* Les rubriques filtrent aussi les matchs : Sénégal = championnat local uniquement. */}
        {filter !== "monde" && <SenegalLeague />}
        {filter !== "senegal" && <Fixtures />}
        <h2 className="news-title">Les dernières infos</h2>

        {items === null ? (
          <p role="status">Chargement de l’actualité…</p>
        ) : items.length === 0 ? (
          <div className="account-panel">
            <h2>L’actualité arrive.</h2>
            <p>Les premières infos s’affichent dès la prochaine mise à jour.</p>
          </div>
        ) : (
          <>
            <div className="news-grid">
              {items.slice(0, shown).map((n) => (
                <a key={n.id} className="news-card" href={n.link} target="_blank" rel="noopener noreferrer">
                  <NewsImage src={n.image_url} label={LABEL[n.category]} />
                  <div>
                    <small>
                      <b>{LABEL[n.category]}</b> · {n.source} · {ago(n.published_at)}
                    </small>
                    <h2>{n.title}</h2>
                    {n.summary && <p>{n.summary}</p>}
                    <span className="news-more">
                      Lire sur {n.source} <Icon size={15} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
            {items.length > shown && (
              <button className="btn btn-dark video-more" onClick={() => setShown(shown + 24)}>
                Plus d’actualités <Icon />
              </button>
            )}
            <p className="news-credit">
              Titres et extraits issus des flux publics de wiwsport, Senego, Sunusport, Foot Mercato, RMC Sport, Le Monde, Le Figaro et 20 Minutes. Chaque article se lit sur le site de son média.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
