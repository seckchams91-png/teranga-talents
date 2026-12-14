import { FormEvent, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { messageService, MAX_MESSAGE } from "../services/messageService";
import { SportTalent } from "./data";
import { useAllTalents } from "./useTalents";
import { PhotoWall } from "./Photos";
import { BlockButton, ReportButton } from "./Safety";
import { cycleTabs, Icon, Modal, Photo, TalentCard } from "./ui";
import { useSaved } from "../context/SavedContext";
import { useAuth } from "../context/AuthContext";
import { useCommunity } from "../context/CommunityContext";
const PASSPORT_TABS = [
  "Aperçu",
  "Vidéos",
  "Photos",
  "Performances",
  "Parcours",
  "Documents",
];

export function Passport() {
  const { followed, compare, toggleFollow, toggleCompare } = useCommunity();
  const { slug } = useParams();
  const { loggedIn } = useAuth();
  const { isTalentSaved, toggleSaveTalent } = useSaved();
  const { talents, loading } = useAllTalents();
  const talent = talents.find(
    (t) =>
      t.slug === slug ||
      (slug?.match(/^\d+/) && t.id === Number(slug.match(/^\d+/)![0])),
  );
  const [tab, setTab] = useState("Aperçu");
  const [contact, setContact] = useState(false);
  const [shared, setShared] = useState("");
  if (!talent && loading)
    return (
      <div className="premium inner-page container not-found">
        <p>Chargement du passeport…</p>
      </div>
    );
  if (!talent)
    return (
      <div className="premium inner-page container not-found">
        <h1>Ce talent n’a pas encore de passeport ici.</h1>
        <Link className="btn btn-dark" to="/talents">
          Explorer les talents <Icon />
        </Link>
      </div>
    );
  const saved = isTalentSaved(talent.id);
  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared("Lien copié");
    } catch {
      setShared("Copiez le lien dans la barre d’adresse de votre navigateur.");
    }
  };
  return (
    <div className="premium inner-page passport-page">
      <div className="container">
        <Link className="back-link" to="/talents">
          ← Retour aux talents
        </Link>
        <div className="passport-hero">
          <div className="passport-photo">
            <Photo talent={talent} />
            {talent.demo && <span>Portrait illustratif</span>}
          </div>
          <div className="passport-main">
            <p className="eyebrow">Passeport sportif numérique · Sénégal</p>
            <div className="passport-name">
              <h1>{talent.name}</h1>
              {talent.verified && (
                <span className="verified-dot">
                  <Icon name="check" size={18} />
                </span>
              )}
            </div>
            <p className="passport-sport">
              {talent.sport} <span>·</span> {talent.specialty}
            </p>
            <p className="passport-city">
              <Icon name="pin" size={18} />
              {talent.age >= 5 ? `${talent.age} ans · ` : ""}{talent.city}, {talent.country}
            </p>
            <p className="passport-club">{talent.club}</p>
            <div className="passport-status">
              <span />
              Ouvert aux opportunités{talent.demo ? " · Démo" : ""}
            </div>
            <div className="sport-stats">
              {talent.stats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div
              className="passport-tabs"
              role="tablist"
              aria-label="Rubriques du passeport"
            >
              {PASSPORT_TABS.map((t, i) => (
                <button
                  key={t}
                  role="tab"
                  tabIndex={tab === t ? 0 : -1}
                  onKeyDown={(e) =>
                    cycleTabs(e, i, PASSPORT_TABS.length, (value) =>
                      setTab(PASSPORT_TABS[value]),
                    )
                  }
                  id={`passport-tab-${t}`}
                  aria-selected={tab === t}
                  aria-controls="passport-panel"
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <section className="print-sheet">
              <h2>Fiche sportive{talent.demo ? " · Démonstration" : ""}</h2>
              <p>{talent.bio}</p>
              <h3>Parcours</h3>
              {talent.history.map((h) => (
                <p key={h.year + h.title}>
                  {h.year} — {h.title} · {h.detail}
                </p>
              ))}
              <h3>Vidéos et documents</h3>
              <p>
                {talent.embeds?.length
                  ? talent.embeds.map((v) => v.title).join(", ")
                  : talent.video
                    ? talent.video.title
                    : "Aucune vidéo disponible"}{" "}
                · Documents privés, non inclus.
              </p>
              <p>
                Vérifications attribuées par l’équipe Teranga Talents.{" "}
                {talent.age < 18
                  ? "Mineur : contacter uniquement via le représentant légal."
                  : "Contact via la plateforme."}
              </p>
            </section>
            {talent.age < 18 && (
              <p className="minor-note">
                <Icon name="shield" size={18} />
                Profil mineur : échanges encadrés par le représentant légal.
                Aucune coordonnée publique.
              </p>
            )}
          </div>
        </div>
        <div className="passport-body">
          <div
            role="tabpanel"
            id="passport-panel"
            aria-labelledby={`passport-tab-${tab}`}
          >
            {tab === "Aperçu" && (
              <>
                <div className="profile-block">
                  <p className="eyebrow">Mon histoire</p>
                  <h2>Le jeu raconte. Le parcours aussi.</h2>
                  <p>{talent.bio}</p>
                  <div className="identity-grid">
                    {[
                      ["Discipline", talent.sport],
                      ["Spécialité", talent.specialty],
                      ["Structure", talent.club],
                      ["Niveau", talent.level],
                      [
                        "Taille",
                        talent.height
                          ? `${talent.height} cm`
                          : "Non renseignée",
                      ],
                      [
                        "Poids",
                        talent.weight ? `${talent.weight} kg` : "Non renseigné",
                      ],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <span>{k}</span>
                        <strong>{v}</strong>
                      </div>
                    ))}
                  </div>
                </div>
                <VideoBlock talent={talent} />
              </>
            )}
            {tab === "Vidéos" && <VideoBlock talent={talent} />}
            {tab === "Photos" && (
              <div className="passport-section">
                <PhotoWall talentSlug={talent.slug} limit={12} />
              </div>
            )}
            {tab === "Performances" && (
              <div className="profile-block">
                <p className="eyebrow">La performance en chiffres</p>
                <h2>Des résultats qui parlent.</h2>
                <p>
                  {talent.demo
                    ? "Statistiques de démonstration, non certifiées."
                    : talent.stats.length
                      ? "Statistiques non certifiées."
                      : "Aucune statistique renseignée pour le moment."}
                </p>
                <div className="performance-grid">
                  {talent.stats.map((s) => (
                    <div key={s.label}>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                      <small>Exemple · saison 2026</small>
                    </div>
                  ))}
                </div>
                <h3>Palmarès</h3>
                <p>Aucun palmarès documenté pour le moment.</p>
              </div>
            )}
            {tab === "Parcours" && (
              <div className="profile-block">
                <p className="eyebrow">Les étapes d’un parcours</p>
                <h2>Chaque saison construit la suite.</h2>
                {talent.history.length ? (
                  <div className="timeline">
                    {talent.history.map((h, i) => (
                      <div key={i}>
                        <span>{h.year}</span>
                        <h3>{h.title}</h3>
                        <p>{h.detail}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>L’historique sportif sera ajouté par le talent.</p>
                )}
              </div>
            )}
            {tab === "Documents" && (
              <div className="profile-block">
                <Icon name="shield" size={35} />
                <h2>La confiance protège le parcours.</h2>
                <p>
                  Licences, autorisations et justificatifs restent privés. Aucun
                  document personnel n’est publié
                  {talent.demo ? " dans cette démonstration" : ""}.
                </p>
                <h3>Recommandations</h3>
                <p>Aucune recommandation confirmée pour le moment.</p>
              </div>
            )}
          </div>
          <aside className="trust-panel">
            <Icon name="shield" size={30} />
            <h3>Un profil. Plusieurs niveaux de confiance.</h3>
            <p>
              {talent.demo
                ? "Statuts simulés pour ce prototype."
                : "Statuts attribués par l’équipe Teranga Talents."}
            </p>
            {talent.trust.map((t) => (
              <div className={t.confirmed ? "confirmed" : ""} key={t.label}>
                <span>{t.confirmed ? "✓" : "○"}</span>
                <div>
                  <strong>{t.label}</strong>
                  <small>
                    {t.confirmed ? "Confirmé" : "Non confirmé"}
                  </small>
                </div>
              </div>
            ))}
            <Link className="text-link" to="/confiance">
              Comprendre la vérification <Icon size={16} />
            </Link>
          </aside>
        </div>
        <section className="passport-contact no-print">
          <h2>Ce talent vous intéresse ?</h2>
          <div className="passport-actions">
            <button
              className="btn btn-green"
              onClick={() => setContact(true)}
            >
              {talent.isMinor ? "Contacter son représentant" : "Envoyer un message"}{" "}
              <Icon name="mail" size={18} />
            </button>
            <button
              className={`btn btn-outline ${saved ? "is-saved" : ""}`}
              onClick={() => toggleSaveTalent(talent.id)}
              aria-pressed={saved}
            >
              <Icon name="heart" size={18} />
              {saved ? "Enregistré" : "Enregistrer"}
            </button>
            <span className="passport-safety">
              <ReportButton type="profile" targetId={talent.slug} label={talent.name} />
              <BlockButton talentSlug={talent.slug} name={talent.name} />
            </span>
            <button className="btn btn-outline" onClick={share}>
              Partager le profil <Icon size={18} />
            </button>
          </div>
          <div className="passport-actions">
            <button
              className="btn btn-outline"
              aria-pressed={followed.includes(talent.id)}
              onClick={() => toggleFollow(talent.id)}
            >
              {followed.includes(talent.id)
                ? "Talent suivi"
                : "Suivre ce talent"}
            </button>
            <button
              className="btn btn-outline"
              disabled={compare.length >= 4 && !compare.includes(talent.id)}
              aria-pressed={compare.includes(talent.id)}
              onClick={() => toggleCompare(talent.id)}
            >
              {compare.includes(talent.id)
                ? "Retirer de la comparaison"
                : "Ajouter à la comparaison"}
            </button>
            <Link className="btn btn-outline" to="/comparer">
              Comparer
            </Link>
            <button
              className="btn btn-outline"
              onClick={() => window.print()}
            >
              Imprimer / PDF
            </button>
          </div>
          {shared && (
            <p role="status" className="feedback">
              {shared}
            </p>
          )}
          <p>
            Suivi enregistré sur cet appareil · aucune notification envoyée.
          </p>
        </section>
        <div className="related-talents">
          <p className="eyebrow">D’autres parcours à découvrir</p>
          <h2>LA RELÈVE A PLUS D’UN VISAGE.</h2>
          <div className="talent-grid">
            {talents.filter((t) => t.id !== talent.id)
              .slice(0, 4)
              .map((t) => (
                <TalentCard talent={t} key={t.id} />
              ))}
          </div>
        </div>
      </div>
      {contact && (
        <Modal
          title={talent.isMinor ? `Contacter le représentant de ${talent.name}` : `Écrire à ${talent.name}`}
          onClose={() => setContact(false)}
        >
          <ContactPanel talent={talent} loggedIn={loggedIn} />
        </Modal>
      )}
    </div>
  );
}
function VideoBlock({ talent }: { talent: SportTalent }) {
  const isNative = talent.video && /\.(mp4|webm)(\?|$)/i.test(talent.video.url);
  return (
    <div className="profile-block">
      <p className="eyebrow">Le jeu en mouvement</p>
      <h2>La performance se montre.</h2>
      {talent.embeds?.length ? (
        <div className="video-embeds">
          {talent.embeds.map((v) => (
            <figure key={v.id}>
              <div className="video-frame">
                {v.kind === "file" ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    src={v.src}
                    poster={v.poster}
                    aria-label={v.title}
                  />
                ) : (
                  <iframe
                    src={v.src}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )}
              </div>
              <figcaption>
                <span>{v.title}</span>
                <ReportButton type="video" targetId={v.id} label={`${v.title} — ${talent.name}`} />
              </figcaption>
            </figure>
          ))}
        </div>
      ) : talent.video ? (
        isNative ? (
          <video
            className="profile-video"
            controls
            playsInline
            preload="none"
            src={talent.video.url}
            poster={talent.video.poster}
            aria-label={talent.video.title}
          />
        ) : (
          <a
            href={talent.video.url}
            className="btn btn-dark"
            target="_blank"
            rel="noreferrer"
          >
            Voir {talent.video.title}
            <Icon name="play" />
          </a>
        )
      ) : (
        <div className="video-empty">
          <Icon name="video" size={40} />
          <h3>Les prochains highlights seront ici.</h3>
          <p>
            {talent.demo
              ? "Aucune vidéo réelle attachée à ce profil de démonstration."
              : "Aucune vidéo publiée pour le moment."}
          </p>
          <div className="video-kinds">
            {["Highlights", "Matchs", "Entraînements", "Compétitions"].map(
              (k) => (
                <span key={k}>{k}</span>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Contact depuis le passeport : chat direct (majeur) ou demande au
// représentant légal (mineur, jamais de message direct).
function ContactPanel({ talent, loggedIn }: { talent: SportTalent; loggedIn: boolean }) {
  const { currentTalent, user } = useAuth();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const minor = !!talent.isMinor;

  if (!loggedIn)
    return (
      <>
        <p>
          {minor
            ? "Ce talent est mineur : la demande est transmise à son représentant légal. Connecte-toi pour l’envoyer."
            : "Connecte-toi pour écrire à ce talent. La conversation se poursuit dans ta messagerie Teranga Talents."}
        </p>
        <Link className="btn btn-green" to="/connexion">
          Se connecter <Icon />
        </Link>
      </>
    );
  if (currentTalent.slug && currentTalent.slug === talent.slug)
    return <p>C’est ton propre passeport.</p>;
  if (done)
    return (
      <p role="status">
        Demande envoyée. Le représentant légal reçoit ton message par e-mail et te répondra directement s’il le souhaite.
      </p>
    );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || !text.trim()) return;
    setBusy(true);
    setError("");
    if (minor) {
      const err = await messageService.requestGuardianContact(talent.slug, text);
      setBusy(false);
      return err ? setError(err) : setDone(true);
    }
    const { id, error } = await messageService.start(talent.slug);
    if (error || !id) {
      setBusy(false);
      return setError(error || "Conversation impossible.");
    }
    const { error: sendError } = await messageService.send(id, user?.id || "", text);
    setBusy(false);
    if (sendError) return setError(sendError);
    navigate(`/messages?c=${id}`);
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      {minor ? (
        <p>
          Ce talent est mineur : pour sa protection, il ne reçoit aucun message direct. Ta demande est envoyée par e-mail à son représentant légal, avec ton adresse e-mail pour qu’il puisse te répondre.
        </p>
      ) : (
        <p>Présente-toi et explique pourquoi tu écris. La suite de l’échange se fait dans ta messagerie.</p>
      )}
      <label htmlFor="contact-text">{minor ? "Ta demande" : "Ton message"}</label>
      <textarea
        id="contact-text"
        rows={5}
        maxLength={MAX_MESSAGE}
        minLength={minor ? 10 : 1}
        required
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={minor ? "Ex. : Je suis entraîneur au club…, nous organisons une détection le…" : "Bonjour, je suis…"}
      />
      {error && <p className="feedback error" role="alert">{error}</p>}
      <button className="btn btn-green" disabled={busy || !text.trim()}>
        {busy ? "Envoi…" : minor ? "Envoyer au représentant" : "Envoyer le message"} <Icon />
      </button>
    </form>
  );
}
