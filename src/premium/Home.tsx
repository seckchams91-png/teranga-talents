import { useState } from "react";
import { Link } from "react-router-dom";
import { ACTORS, SPORTS } from "./data";
import {
  cycleTabs,
  Icon,
  Reveal,
  SectionHeading,
  SportIllustration,
  TalentCard,
} from "./ui";
import { OpportunityCard } from "./cards";
import hero from "../../assets/hero-fullhd-bright.webp";
import { PhotoWall } from "./Photos";
import { useAllTalents } from "./useTalents";
import { useOpportunities } from "./Opportunities";
import { RealStructureCard, SportVideos, useOrganizations, VideoWall } from "./Live";
export function Home() {
  const [sport, setSport] = useState("Tous");
  const [actor, setActor] = useState(0);
  const activeActor = ACTORS[actor];
  const { talents } = useAllTalents();
  const { opportunities } = useOpportunities();
  const orgs = useOrganizations() || [];
  const shownTalents = talents
    .filter((t) => sport === "Tous" || t.sport === sport)
    .slice(0, 8);
  const upcoming = opportunities.filter((o) => o.statut !== "Terminée");
  return (
    <div className="premium home-page">
      <section className="reference-hero hero-fullhd" aria-labelledby="hero-title">
        <h1 id="hero-title" className="reference-sr">Le talent mérite d’être vu.</h1>
        <p className="reference-sr">
          Teranga Talents connecte les talents sportifs du Sénégal et d’Afrique aux clubs, académies, recruteurs et opportunités : athlétisme, football, basketball et lutte, sur fond de Dakar.
        </p>
        <img
          className="hero-media"
          src={hero}
          alt=""
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
        />
      </section>
      <section className="section section-white home-videos" id="videos">
        <div className="container">
          <SectionHeading
            number="00"
            label="Toutes disciplines"
            title="LES DERNIÈRES VIDÉOS"
            accent="DES TALENTS."
            text="Entraînements, matchs, compétitions : chaque vidéo publiée apparaît ici, la plus récente en premier."
            to="/dashboard?tab=videos"
            cta="Publier ma vidéo"
          />
          <VideoWall />
        </div>
      </section>
      <section className="section section-white home-sport-videos" id="videos-sport">
        <div className="container">
          <SectionHeading
            number="00"
            label="Football · Basket"
            title="LES VIDÉOS SPORT"
            accent="DU MOMENT."
            text="Les derniers résumés et temps forts publiés par la FIFA, la NBA et l’UEFA."
          />
          <SportVideos />
        </div>
      </section>
      <section className="section section-cream home-photos" id="photos">
        <div className="container">
          <SectionHeading
            number="00"
            label="En images"
            title="LES DERNIÈRES PHOTOS"
            accent="DE LA COMMUNAUTÉ."
            text="Entraînements, matchs, podiums, coulisses : les photos publiées par les talents, les clubs et les pros."
            to="/dashboard?tab=photos"
            cta="Publier mes photos"
          />
          <PhotoWall />
        </div>
      </section>
      <section className="container orientation">
        <h2>QUE CHERCHEZ-VOUS ?</h2>
        <div className="orientation-grid">
          {[
            [
              "Je suis un talent",
              "Créer mon profil",
              "/inscription?role=talent",
            ],
            ["Je cherche un talent", "Explorer les talents", "/talents"],
            [
              "Je représente un club / une académie",
              "Publier une opportunité / référencer ma structure",
              "/inscription?role=organization",
            ],
            [
              "Je suis une boutique / un professionnel du sport",
              "Rejoindre Teranga Sport Market",
              "/partenaires",
            ],
          ].map(([title, cta, to]) => (
            <Link key={to} to={to}>
              <strong>{title}</strong>
              <span>{cta} →</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="discipline-ribbon">
        <span>UN PAYS DE TALENTS.</span>
        <div>
          {[
            "Football",
            "Basketball",
            "Lutte sénégalaise",
            "Athlétisme",
            "Handball",
            "Parasport",
          ].map((s, i) => (
            <span key={s}>
              {i > 0 && <b>✳</b>}
              {s}
            </span>
          ))}
        </div>
        <span>TOUS LES SPORTS.</span>
      </div>

      <section className="section section-cream" id="talents">
        <div className="container">
          <Reveal>
            <SectionHeading
              number="01"
              label="La relève est ici"
              title="DÉCOUVRE LES TALENTS"
              accent="QUI FERONT DEMAIN."
              to="/talents"
              cta="Explorer tous les talents"
            />
            <div className="section-toolbar">
              <div
                className="pills"
                aria-label="Filtrer les talents à découvrir"
              >
                {["Tous", "Football", "Athlétisme", "Lutte", "Basketball"].map(
                  (s) => (
                    <button
                      key={s}
                      onClick={() => setSport(s)}
                      className={sport === s ? "active" : ""}
                      aria-pressed={sport === s}
                    >
                      {s}
                    </button>
                  ),
                )}
              </div>
            </div>
            {shownTalents.length ? (
              <div className="talent-grid">
                {shownTalents.map((t) => (
                  <TalentCard talent={t} key={t.id} />
                ))}
              </div>
            ) : (
              <div className="account-panel">
                <h2>
                  {talents.length
                    ? "Aucun talent dans cette discipline pour le moment."
                    : "Les premiers passeports arrivent."}
                </h2>
                <Link className="btn btn-green" to="/inscription">
                  Créer mon passeport sportif <Icon />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section section-forest" id="sports">
        <div className="container">
          <Reveal>
            <SectionHeading
              number="02"
              label="Une ambition. Toutes les disciplines."
              title="TOUS LES TERRAINS."
              accent="TOUS LES TALENTS."
              text="Sur le terrain, la piste ou dans l’arène. Le talent n’a pas une seule discipline."
            />
            <div className="sport-grid">
              {SPORTS.slice(0, 4).map((s) => (
                <Link
                  className={`discipline-card sport-${s.name.toLowerCase()}`}
                  to={`/talents?sport=${encodeURIComponent(s.name)}`}
                  key={s.name}
                >
                  <SportIllustration sport={s.name} />
                  <div className="discipline-overlay" />
                  <span className="discipline-number">{s.code}</span>
                  <div>
                    <h3>{s.name === "Lutte" ? "Lutte sénégalaise" : s.name}</h3>
                    <span>
                      Explorer les talents <Icon size={20} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="other-sports">
              {SPORTS.slice(4).map((s) => (
                <Link
                  key={s.name}
                  to={`/talents?sport=${encodeURIComponent(s.name)}`}
                >
                  {s.name}
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-white" id="opportunites">
        <div className="container">
          <Reveal>
            <SectionHeading
              number="03"
              label="La prochaine étape"
              title="DES OPPORTUNITÉS"
              accent="CONCRÈTES."
              text="Un essai. Une détection. Une bourse. Le début de quelque chose."
              to="/opportunites"
              cta="Voir les opportunités"
            />
            {upcoming.length ? (
              <div className="opportunity-grid">
                {upcoming.slice(0, 3).map((o) => (
                  <OpportunityCard opportunity={o} key={o.uuid} />
                ))}
              </div>
            ) : (
              <div className="account-panel">
                <h2>Les premières opportunités arrivent.</h2>
                <p>
                  Club ou académie ? Publiez vos détections et essais, les
                  talents postulent avec leur passeport sportif.
                </p>
                <Link
                  className="btn btn-green"
                  to="/inscription?role=organization"
                >
                  Publier une opportunité <Icon />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section section-sage" id="structures">
        <div className="container">
          <Reveal>
            <div className="structure-heading">
              <SectionHeading
                number="04"
                label="Là où le talent grandit"
                title="LES BONNES STRUCTURES."
                accent="LES BELLES TRAJECTOIRES."
                text="Des lieux pour apprendre, progresser et construire la suite."
              />
              <Link
                className="btn btn-dark"
                to="/inscription?role=organization"
              >
                Référencer ma structure <Icon size={18} />
              </Link>
            </div>
            {orgs.length > 0 && (
              <div className="structure-grid">
                {orgs.slice(0, 3).map((o) => (
                  <RealStructureCard org={o} key={o.id} />
                ))}
              </div>
            )}
            <Link to="/structures" className="text-link section-end-link">
              Découvrir les clubs & académies <Icon size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-ink" id="ecosysteme">
        <div className="container">
          <Reveal>
            <SectionHeading
              number="05"
              label="Plus qu’une plateforme. Un collectif."
              title="LE SPORT AFRICAIN"
              accent="SE CONNECTE ICI."
            />
            <div className="ecosystem-layout">
              <div
                className="actor-tabs"
                role="tablist"
                aria-label="Acteurs de l’écosystème"
              >
                {ACTORS.map((a, i) => (
                  <button
                    key={a.name}
                    role="tab"
                    tabIndex={actor === i ? 0 : -1}
                    onKeyDown={(e) => cycleTabs(e, i, ACTORS.length, setActor)}
                    aria-selected={actor === i}
                    aria-controls="actor-content"
                    id={`actor-tab-${i}`}
                    onClick={() => setActor(i)}
                  >
                    <span>{a.number}</span>
                    {a.name}
                    <Icon size={18} />
                  </button>
                ))}
              </div>
              <div
                className="actor-detail"
                role="tabpanel"
                id="actor-content"
                aria-labelledby={`actor-tab-${actor}`}
                key={actor}
              >
                <div className="actor-orbit">
                  <span className="orbit-ring" />
                  <span className="orbit-word">
                    TERANGA
                    <br />
                    <b>TALENTS</b>
                  </span>
                  <span className="orbit-dot">
                    <Icon
                      name={
                        [
                          "run",
                          "building",
                          "search",
                          "people",
                          "coach",
                          "shield",
                          "bag",
                        ][actor]
                      }
                      size={27}
                    />
                  </span>
                </div>
                <p className="eyebrow">{activeActor.name}</p>
                <h3>{activeActor.title}</h3>
                <p>{activeActor.text}</p>
                <Link className="btn btn-green" to={activeActor.to}>
                  {activeActor.cta}
                  <Icon size={18} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-cream how-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              number="06"
              label="À toi de jouer"
              title="TON TALENT."
              accent="TON PARCOURS. TA CHANCE."
            />
            <div className="steps-grid">
              {[
                [
                  "01",
                  "Crée ton passeport.",
                  "Ton sport, ton parcours, tes ambitions. Un profil qui te ressemble.",
                  "user",
                ],
                [
                  "02",
                  "Montre tes performances.",
                  "Vidéos, résultats, temps, statistiques. Laisse ton jeu parler.",
                  "play",
                ],
                [
                  "03",
                  "Ouvre les bonnes portes.",
                  "Découvre les structures et les opportunités adaptées à ton parcours.",
                  "arrow",
                ],
              ].map(([n, title, text, icon]) => (
                <div className="step" key={n}>
                  <div className="step-top">
                    <span>{n}</span>
                    <Icon name={icon} size={30} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="trust-line">
              <Icon name="shield" />
              <p>
                La confiance se construit.
                <br />
                <span>
                  Identité, structure et performances : des vérifications
                  distinctes, jamais un faux score.
                </span>
              </p>
              <Link to="/talents" className="text-link">
                Découvrir le passeport <Icon size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="section section-white market-section"
        id="marketplace"
      >
        <div className="container">
          <Reveal>
            <SectionHeading
              number="07"
              label="Équipe tes ambitions"
              title="TERANGA"
              accent="SPORT MARKET."
              text="Le bon équipement. Les bons services. Au plus près de ton sport."
              to="/marketplace"
              cta="Explorer le marketplace"
            />
            <div className="account-panel">
              <p className="eyebrow">Bientôt disponible</p>
              <h2>Le marketplace ouvre avec nos premiers partenaires.</h2>
              <p>
                Équipement, préparation physique, coachs, vidéo : les offres
                des boutiques et professionnels partenaires arriveront ici.
              </p>
            </div>
            <div className="partner-line">
              <span>Boutique, marque ou professionnel du sport ?</span>
              <Link className="text-link" to="/partenaires">
                Prends ta place dans le collectif <Icon size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-sage events-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              number="08"
              label="Le sport se vit ensemble"
              title="AGENDA SPORTIF"
              accent="SUR LE TERRAIN."
              to="/evenements"
              cta="Voir l’agenda"
            />
            {upcoming.length ? (
              <div className="event-layout">
                <Link
                  className="featured-event"
                  to={`/opportunites/${upcoming[0].slug}`}
                >
                  <SportIllustration sport={upcoming[0].sport} />
                  <div>
                    <span className="sport-tag">
                      {upcoming[0].type} · {upcoming[0].sport}
                    </span>
                    <h3>{upcoming[0].titre.toUpperCase()}</h3>
                    <p>
                      {upcoming[0].structure} · {upcoming[0].ville} ·{" "}
                      {upcoming[0].date}
                    </p>
                    <span className="text-link">
                      Découvrir l’opportunité <Icon />
                    </span>
                  </div>
                </Link>
                <div className="event-list">
                  {upcoming.slice(1, 4).map((o) => (
                    <Link to={`/opportunites/${o.slug}`} key={o.uuid}>
                      <div className="event-date">
                        <b>{o.date.split(" ")[0]}</b>
                        <span>{(o.date.split(" ")[1] || "").slice(0, 3).toUpperCase()}</span>
                      </div>
                      <div>
                        <small>
                          {o.type} · {o.sport}
                        </small>
                        <h3>{o.titre}</h3>
                        <p>
                          <Icon name="pin" size={14} />
                          {o.ville} · {o.age}
                        </p>
                      </div>
                      <Icon size={20} />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="account-panel">
                <h2>Les prochains rendez-vous arrivent.</h2>
                <p>
                  Détections, essais et tournois publiés par les clubs
                  apparaîtront ici, par date.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <p className="eyebrow">La suite commence avec toi.</p>
          <h2>
            LE MONDE DOIT
            <br />
            <em>VOIR TON TALENT.</em>
          </h2>
          <div>
            <p>
              Un terrain peut être loin.
              <br />
              Une opportunité peut être ici.
            </p>
            <Link className="btn btn-green" to="/inscription">
              Créer mon profil <Icon />
            </Link>
          </div>
          <span className="cta-star" aria-hidden="true">
            ✳
          </span>
        </div>
      </section>
    </div>
  );
}
