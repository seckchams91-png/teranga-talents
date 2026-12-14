import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSaved } from "../context/SavedContext";
import { isSupabaseConfigured } from "../lib/supabase";
import { authService } from "../services/authService";
import { lookupService, Lookup } from "../services/lookupService";
import { myProfileService } from "../services/myProfileService";
import { invalidateRealTalents } from "./useTalents";
import { messageService } from "../services/messageService";
import { MyPhotos } from "./Photos";
import { DeleteAccount } from "./DeleteAccount";
import {
  isUpload,
  MAX_VIDEO_MINUTES,
  ModerationStatus,
  parseRow,
  TalentVideoRow,
  thumbnailUrl,
  VIDEO_TYPES,
  videoService,
} from "../services/videoService";
import { UserRole } from "../types/user";
import { SPORTS } from "./data";
import { useAllOpportunities } from "./Opportunities";
import {
  APPLICATION_STATUS_LABEL,
  opportunityService,
  ORGANIZATION_TYPES,
} from "../services/opportunityService";
import { Icon, Modal } from "./ui";
import { OpportunityCard } from "./cards";
export function AccountForm({
  registerMode = false,
}: {
  registerMode?: boolean;
}) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  // Page protégée d'où l'on a été redirigé vers la connexion (ProtectedRoute).
  const fromPath = (useLocation().state as { from?: { pathname?: string } })
    ?.from?.pathname;
  const auth = useAuth();
  const [orgType, setOrgType] = useState(ORGANIZATION_TYPES[0]);
  const requestedRole = params.get("role");
  const [role, setRole] = useState<UserRole>(
    requestedRole === "professional" || requestedRole === "organization"
      ? requestedRole
      : "talent",
  );
  const [sport, setSport] = useState("Football");
  const [stage, setStage] = useState(1);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  // Référentiels réels (base) : utilisés en mode Supabase pour renseigner de
  // vraies clés étrangères. En mode démo, on garde la liste SPORTS figée.
  const [sportsList, setSportsList] = useState<Lookup[]>([]);
  const [regionsList, setRegionsList] = useState<Lookup[]>([]);
  const [positionsList, setPositionsList] = useState<Lookup[]>([]);
  const [sportId, setSportId] = useState("");
  const [regionId, setRegionId] = useState("");
  const [positionId, setPositionId] = useState("");
  // Écran « Vérifie ta boîte mail » après une inscription à confirmer.
  const [confirmSentTo, setConfirmSentTo] = useState("");
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const resend = async () => {
    setResending(true);
    try {
      await authService.resendConfirmation(confirmSentTo);
      setResent(true);
    } finally {
      setResending(false);
    }
  };
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    lookupService.getSports().then((list) => {
      setSportsList(list);
      setSportId((prev) => prev || list[0]?.id || "");
    });
    lookupService.getRegions().then(setRegionsList);
  }, []);
  useEffect(() => {
    if (!isSupabaseConfigured || !sportId) return;
    setPositionId("");
    lookupService.getPositions(sportId).then(setPositionsList);
  }, [sportId]);
  const [fields, setFields] = useState<Record<string, string>>({
    prenom: "",
    nom: "",
    city: "Dakar",
    club: "",
    specialty: "",
    email: "",
    password: "",
    dob: "",
    structure: "",
  });
  const update = (key: string, value: string) =>
    setFields((prev) => ({
      ...prev,
      [key]: value,
    }));
  const finish = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (registerMode && stage === 1) {
      setStage(2);
      return;
    }
    setPending(true);
    try {
      if (registerMode) {
        const age = fields.dob
          ? Math.floor(
              (Date.now() - new Date(fields.dob).getTime()) / 31557600000,
            )
          : 18;
        const useDb = isSupabaseConfigured;
        const sportName = useDb
          ? sportsList.find((s) => s.id === sportId)?.name || sport
          : sport;
        const posName = useDb
          ? positionsList.find((p) => p.id === positionId)?.name ||
            fields.specialty
          : fields.specialty;
        const regionName = useDb
          ? regionsList.find((r) => r.id === regionId)?.name
          : undefined;
        await auth.register(
          role,
          {
            prenom: fields.prenom,
            nom: fields.nom,
            ville: fields.city,
            region: regionName,
            discipline: sportName,
            sport: sportName,
            poste: posName,
            specialite: posName,
            club:
              role === "organization"
                ? fields.structure
                : fields.club || "Sans structure",
            date_of_birth: fields.dob || undefined,
            age,
            mineur: age < 18,
            verified: false,
            verification_status: "unverified",
            bio: "Mon parcours sportif commence ici.",
          },
          useDb ? fields.email : undefined,
          useDb ? fields.password : undefined,
          useDb && role === "talent"
            ? {
                sportId,
                regionId,
                city: fields.city,
                dateOfBirth: fields.dob,
                positionId: positionId || undefined,
              }
            : useDb && role === "organization"
              ? {
                  sportId,
                  regionId,
                  city: fields.city,
                  orgName: fields.structure,
                  orgType,
                }
              : undefined,
        );
      } else
        await auth.login(
          role,
          isSupabaseConfigured ? fields.email : undefined,
          isSupabaseConfigured ? fields.password : undefined,
        );
      const next = params.get("next") || fromPath;
      navigate(
        next && next.startsWith("/") && !next.startsWith("//")
          ? next
          : role === "organization"
            ? "/dashboard/structure"
            : "/dashboard",
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "La connexion a échoué. Réessayez.";
      // Inscription réussie en attente de confirmation : page dédiée.
      if (msg.startsWith("Compte créé")) {
        setConfirmSentTo(fields.email);
      } else {
        setError(msg);
      }
    } finally {
      setPending(false);
    }
  };
  const field = (key: string, label: string, type = "text") => (
    <label>
      {label}
      <input
        value={fields[key] || ""}
        onChange={(e) => update(key, e.target.value)}
        type={type}
        required={key !== "club"}
        autoComplete={
          key === "password"
            ? registerMode
              ? "new-password"
              : "current-password"
            : key === "email"
              ? "email"
              : "off"
        }
        minLength={key === "password" ? 8 : undefined}
        max={
          type === "date" ? new Date().toISOString().slice(0, 10) : undefined
        }
      />
    </label>
  );
  if (confirmSentTo) {
    return (
      <div className="premium inner-page premium-auth">
        <div className="container auth-confirm">
          <div className="auth-confirm-panel">
            <span className="auth-confirm-icon" aria-hidden="true">
              <Icon name="mail" size={40} />
            </span>
            <p className="eyebrow">Dernière étape</p>
            <h1>
              VÉRIFIE
              <br />
              <em>TA BOÎTE MAIL.</em>
            </h1>
            <p className="auth-confirm-lead">
              On vient d’envoyer un lien de confirmation à
              <br />
              <strong>{confirmSentTo}</strong>
            </p>
            <p>
              Clique sur ce lien pour activer ton compte, puis connecte-toi.
              Pense à regarder tes spams ou courriers indésirables.
            </p>
            <div className="auth-confirm-actions">
              <Link className="btn btn-green" to="/connexion">
                Aller à la connexion <Icon size={18} />
              </Link>
              <button
                type="button"
                className="btn btn-outline"
                onClick={resend}
                disabled={resending || resent}
              >
                {resending
                  ? "Envoi…"
                  : resent
                    ? "E-mail renvoyé ✓"
                    : "Renvoyer l’e-mail"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="premium inner-page premium-auth">
      <div className="container auth-layout">
        <div className="auth-intro">
          <p className="eyebrow">
            {registerMode ? "À toi de jouer" : "Heureux de te retrouver"}
          </p>
          <h1>
            {registerMode ? (
              <>
                MONTRE TON JEU.
                <br />
                <em>OUVRE TON AVENIR.</em>
              </>
            ) : (
              <>
                TON PARCOURS.
                <br />
                <em>LA SUITE EST ICI.</em>
              </>
            )}
          </h1>
          <p>
            Sportif, club ou professionnel : prends ta place dans le collectif
            Teranga Talents.
          </p>
          <div className="partner-benefits">
            <p>
              <Icon name="user" />
              Un passeport sportif qui te ressemble.
            </p>
            <p>
              <Icon name="video" />
              Des performances pour raconter ton jeu.
            </p>
            <p>
              <Icon name="shield" />
              Un parcours respectueux de chacun.
            </p>
          </div>
        </div>
        <div className="auth-panel">
          <h2>{registerMode ? "Créer mon profil" : "Connexion"}</h2>
          {!isSupabaseConfigured && (
            <p className="demo-note">
              Mode démonstration : compte local temporaire, aucun mot de passe
              demandé et aucun envoi à un serveur.
            </p>
          )}
          <form onSubmit={finish}>
            {(!registerMode || stage === 1) && (
              <>
                <label>Je suis</label>
                <div className="pills">
                  {(
                    [
                      ["talent", "Sportif"],
                      ["organization", "Club / Académie"],
                      ["professional", "Professionnel"],
                    ] as const
                  ).map(([r, label]) => (
                    <button
                      type="button"
                      className={role === r ? "active" : ""}
                      aria-pressed={role === r}
                      onClick={() => setRole(r)}
                      key={r}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}
            {registerMode && (
              <div className="auth-steps">
                <span>Étape {stage} / 2</span>
                {stage === 1 ? "Ton identité" : "Ton parcours"}
              </div>
            )}
            {registerMode && stage === 1 && (
              <>
                <div className="form-grid">
                  {field("prenom", "Prénom")}
                  {field("nom", "Nom")}
                </div>
                {role === "talent" && field("dob", "Date de naissance", "date")}
                {role === "organization" &&
                  field("structure", "Nom du club / de l’académie")}
                {isSupabaseConfigured && (
                  <>
                    {field("email", "Adresse e-mail", "email")}
                    {field(
                      "password",
                      "Mot de passe · 8 caractères minimum",
                      "password",
                    )}
                  </>
                )}
              </>
            )}
            {registerMode && stage === 2 && (
              <>
                {isSupabaseConfigured ? (
                  <>
                    <label>
                      {role === "talent"
                        ? "Ta discipline"
                        : "Discipline principale"}
                      <select
                        aria-label={
                          role === "talent"
                            ? "Ta discipline"
                            : "Discipline principale"
                        }
                        value={sportId}
                        onChange={(e) => setSportId(e.target.value)}
                        required
                      >
                        {sportsList.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    {role === "talent" && positionsList.length > 0 && (
                      <label>
                        Poste / spécialité
                        <select
                          aria-label="Poste ou spécialité"
                          value={positionId}
                          onChange={(e) => setPositionId(e.target.value)}
                        >
                          <option value="">Choisir (facultatif)</option>
                          {positionsList.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    {role === "organization" && (
                      <label>
                        Type de structure
                        <select
                          aria-label="Type de structure"
                          value={orgType}
                          onChange={(e) => setOrgType(e.target.value)}
                        >
                          {ORGANIZATION_TYPES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </label>
                    )}
                    {(role === "talent" || role === "organization") && (
                      <label>
                        {role === "talent" ? "Ta région" : "Région"}
                        <select
                          aria-label="Région"
                          value={regionId}
                          onChange={(e) => setRegionId(e.target.value)}
                          required
                        >
                          <option value="">Choisir</option>
                          {regionsList.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                  </>
                ) : (
                  <>
                    <label>
                      {role === "talent"
                        ? "Ta discipline"
                        : "Discipline principale"}
                      <select
                        aria-label={
                          role === "talent"
                            ? "Ta discipline"
                            : "Discipline principale"
                        }
                        value={sport}
                        onChange={(e) => {
                          setSport(e.target.value);
                          update("specialty", "");
                        }}
                      >
                        {SPORTS.map((s) => (
                          <option key={s.name}>{s.name}</option>
                        ))}
                      </select>
                    </label>
                    {role === "talent" && (
                      <label>
                        {SPORTS.find((s) => s.name === sport)?.category ||
                          "Spécialité"}
                        {SPORTS.find((s) => s.name === sport)?.options
                          .length ? (
                          <select
                            aria-label={
                              SPORTS.find((s) => s.name === sport)?.category ||
                              "Spécialité"
                            }
                            required
                            value={fields.specialty}
                            onChange={(e) => update("specialty", e.target.value)}
                          >
                            <option value="">Choisir</option>
                            {SPORTS.find((s) => s.name === sport)!.options.map(
                              (s) => (
                                <option key={s}>{s}</option>
                              ),
                            )}
                          </select>
                        ) : (
                          <input
                            required
                            value={fields.specialty}
                            onChange={(e) => update("specialty", e.target.value)}
                            placeholder="Ta spécialité ou catégorie"
                          />
                        )}
                      </label>
                    )}
                  </>
                )}
                {field("city", "Ville")}
                {role === "talent" &&
                  field("club", "Club / académie (facultatif)")}
                {role === "professional" && (
                  <label>
                    Ton activité
                    <select required defaultValue="">
                      <option disabled value="">
                        Choisir
                      </option>
                      {[
                        "Recruteur",
                        "Scout",
                        "Agent",
                        "Coach",
                        "Préparateur physique",
                        "Autre professionnel",
                      ].map((a) => (
                        <option key={a}>{a}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="form-check">
                  <input type="checkbox" required />
                  <span>
                    J’accepte la{" "}
                    <Link to="/confiance" target="_blank">
                      charte de confiance
                    </Link>{" "}
                    et la{" "}
                    <Link to="/confidentialite" target="_blank">
                      politique de confidentialité
                    </Link>
                    .
                  </span>
                </label>
                {role === "talent" &&
                  fields.dob &&
                  Math.floor(
                    (Date.now() - new Date(fields.dob).getTime()) / 31557600000,
                  ) < 18 && (
                    <label className="form-check">
                      <input type="checkbox" required />
                      Je suis mineur : mon représentant légal est informé et
                      accompagne la création de ce profil.
                    </label>
                  )}
              </>
            )}
            {!registerMode && isSupabaseConfigured && (
              <>
                {field("email", "Adresse e-mail", "email")}
                {field("password", "Mot de passe", "password")}
              </>
            )}
            {error &&
              (error.startsWith("Compte créé") ? (
                <p className="demo-note" role="status">
                  {error}
                </p>
              ) : (
                <p className="form-error" role="alert">
                  {error}
                </p>
              ))}
            <button type="submit" className="btn btn-green" disabled={pending}>
              {pending
                ? "Connexion en cours…"
                : registerMode && stage === 1
                  ? "Continuer"
                  : registerMode
                    ? "Créer mon profil"
                    : isSupabaseConfigured
                      ? "Me connecter"
                      : "Ouvrir un compte de démonstration"}
              <Icon size={18} />
            </button>
            {registerMode && stage === 2 && (
              <button
                type="button"
                className="reset-link"
                onClick={() => setStage(1)}
              >
                ← Revenir à mon identité
              </button>
            )}
          </form>
          <p className="auth-bottom-link">
            {registerMode ? "Déjà inscrit ?" : "Pas encore de profil ?"}{" "}
            <Link to={registerMode ? "/connexion" : "/inscription"}>
              {registerMode ? "Se connecter" : "Créer mon profil"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export function Account() {
  const opportunities = useAllOpportunities();
  const auth = useAuth();
  const saved = useSaved();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(
    searchParams.get("tab") === "candidatures"
      ? "Mes candidatures"
      : searchParams.get("tab") === "videos"
        ? "Mes vidéos"
        : searchParams.get("tab") === "photos"
          ? "Mes photos"
          : "Mon parcours",
  );
  const [myApps, setMyApps] = useState<Awaited<
    ReturnType<typeof opportunityService.listMyApplications>
  > | null>(null);
  useEffect(() => {
    if (!auth.user || auth.role !== "talent") {
      setMyApps([]);
      return;
    }
    opportunityService.listMyApplications(auth.user.id).then(setMyApps);
  }, [auth.user, auth.role]);
  const [edit, setEdit] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const talent = auth.currentTalent;
  const [uploading, setUploading] = useState(false);
  const [photoMsg, setPhotoMsg] = useState("");
  const onPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !auth.user) return;
    setUploading(true);
    setPhotoMsg("");
    const { url, error } = await myProfileService.uploadAvatar(
      auth.user.id,
      file,
    );
    setUploading(false);
    if (error) setPhotoMsg(error);
    else if (url) {
      auth.updateCurrentTalent({ photo: url });
      setPhotoMsg("Photo mise à jour.");
    }
  };
  const savedOffers = opportunities.filter((o) =>
    saved.savedOpportunityIds.includes(o.id),
  );
  const addVideo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const url = String(data.get("url"));
    if (!/^https:\/\//.test(url)) {
      setMessage("Utilisez un lien HTTPS vers une vidéo.");
      return;
    }
    auth.updateCurrentTalent({
      videos: [
        ...talent.videos,
        {
          id: Date.now(),
          titre: String(data.get("title")),
          url,
          thumb: talent.photo,
          vues: 0,
          date: new Date().toISOString().slice(0, 10),
        },
      ],
    });
    setMessage("Vidéo ajoutée au profil de cette session de démonstration.");
    e.currentTarget.reset();
  };
  return (
    <div className="premium inner-page account-page">
      <div className="container">
        <div className="account-heading">
          <div>
            <p className="eyebrow">
              {auth.role === "professional"
                ? "Mon espace professionnel"
                : "Mon espace sportif"}
            </p>
            <h1>LA SUITE SE JOUE ICI.</h1>
          </div>
          <button
            className="btn btn-outline"
            onClick={async () => {
              await auth.logout();
              navigate("/");
            }}
          >
            Me déconnecter
          </button>
        </div>
        <div className="pills">
          {[
            "Mon parcours",
            "Mes opportunités",
            "Mes candidatures",
            "Mes vidéos",
            "Mes photos",
          ].map((t) => (
            <button
              key={t}
              className={t === tab ? "active" : ""}
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        {tab === "Mon parcours" && (
          <div className="account-panel">
            <div className="account-profile-summary">
              <img src={talent.photo} alt="Illustration de profil" />
              <div>
                <h3>
                  {`${talent.prenom} ${talent.nom}`.trim() || "Mon profil"}
                </h3>
                <p>
                  {[talent.discipline, talent.poste, talent.ville]
                    .filter(Boolean)
                    .join(" · ") || "Profil à compléter"}
                </p>
                <div className="account-profile-actions">
                  <button
                    className="btn btn-green"
                    onClick={() => setEdit(true)}
                  >
                    Modifier mon profil <Icon size={17} />
                  </button>
                  {talent.slug && (
                    <Link
                      className="btn btn-outline"
                      to={`/talents/${talent.slug}`}
                    >
                      Voir mon passeport
                    </Link>
                  )}
                  {auth.role === "admin" && (
                    <Link className="btn btn-dark" to="/admin/moderation">
                      Modérer les vidéos
                    </Link>
                  )}
                  {isSupabaseConfigured && auth.user && (
                    <label className="btn btn-outline">
                      <input
                        type="file"
                        className="visually-hidden"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={onPhoto}
                        disabled={uploading}
                      />
                      {uploading
                        ? "Envoi…"
                        : talent.photo.startsWith("data:")
                          ? "Ajouter ma photo"
                          : "Changer ma photo"}
                    </label>
                  )}
                </div>
                {photoMsg && (
                  <p className="feedback" role="status">
                    {photoMsg}
                  </p>
                )}
              </div>
            </div>
            <div className="account-metrics">
              <div>
                <strong>{savedOffers.length}</strong>
                <span>Offres enregistrées</span>
              </div>
              <div>
                <strong>{myApps?.length ?? 0}</strong>
                <span>Candidatures envoyées</span>
              </div>
            </div>
            <h2>Le prochain pas compte.</h2>
            <p>
              Complète ton parcours, montre tes performances et découvre les
              opportunités adaptées à ta discipline.
            </p>
            <div className="dashboard-links">
              <Link
                to={`/opportunites?sport=${encodeURIComponent(talent.discipline)}`}
              >
                Voir les opportunités de ma discipline
              </Link>
              <Link to="/videos">Voir les vidéos des talents</Link>
            </div>
          </div>
        )}
        {tab === "Mes opportunités" &&
          (savedOffers.length ? (
            <div className="opportunity-grid">
              {savedOffers.map((o) => (
                <OpportunityCard opportunity={o} key={o.id} />
              ))}
            </div>
          ) : (
            <div className="account-panel">
              <h2>Une prochaine porte à ouvrir.</h2>
              <Link className="btn btn-dark" to="/opportunites">
                Découvrir les opportunités <Icon />
              </Link>
            </div>
          ))}
        {tab === "Mes candidatures" && (
          <div className="account-panel">
            <h2>Mes prochaines étapes.</h2>
            <p>
              Suis ici tes candidatures. Tu es aussi prévenu par e-mail quand
              une structure te présélectionne ou t’invite.
            </p>
            {myApps === null ? (
              <p>Chargement…</p>
            ) : myApps.length ? (
              myApps.map((a) => (
                <div className="application-row" key={a.id}>
                  <div>
                    <h3>
                      {a.slug ? (
                        <Link to={`/opportunites/${a.slug}`}>{a.title}</Link>
                      ) : (
                        a.title
                      )}
                    </h3>
                    <p>
                      {[a.orgName, a.city, a.date].filter(Boolean).join(" · ")}{" "}
                      · envoyée le{" "}
                      {new Date(a.submitted_at).toLocaleDateString("fr-FR")}
                    </p>
                    {a.contact && (a.contact.email || a.contact.phone) && (
                      <p className="application-contact">
                        Contact de la structure :{" "}
                        {a.contact.email && (
                          <a href={`mailto:${a.contact.email}`}>
                            {a.contact.email}
                          </a>
                        )}
                        {a.contact.email && a.contact.phone && " · "}
                        {a.contact.phone && (
                          <a href={`tel:${a.contact.phone}`}>
                            {a.contact.phone}
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                  <span className={`application-status application-status-${a.status}`}>
                    {APPLICATION_STATUS_LABEL[a.status]}
                  </span>
                </div>
              ))
            ) : (
              <Link className="btn btn-dark" to="/opportunites">
                Découvrir les opportunités <Icon />
              </Link>
            )}
          </div>
        )}
        {tab === "Mes photos" && <MyPhotos />}
        {tab === "Mes vidéos" && isSupabaseConfigured && auth.user && (
          <MyVideos userId={auth.user.id} />
        )}
        {tab === "Mes vidéos" && !(isSupabaseConfigured && auth.user) && (
          <div className="account-panel">
            <h2>Montre ce que tu sais faire.</h2>
            <p>
              Ajoute un lien vers tes highlights. Le profil reste local à cette
              session ; aucun fichier n’est téléversé.
            </p>
            <form onSubmit={addVideo}>
              <label>
                Titre
                <input
                  name="title"
                  required
                  placeholder="Entraînement, match, performance…"
                />
              </label>
              <label>
                Lien HTTPS de la vidéo
                <input name="url" type="url" required placeholder="https://…" />
              </label>
              <button className="btn btn-green" type="submit">
                Ajouter à mon profil démo <Icon name="video" size={18} />
              </button>
            </form>
            {message && (
              <p role="status" className="feedback">
                {message}
              </p>
            )}
            <div className="timeline">
              {talent.videos
                .filter((v) => /^https:\/\//.test(v.url))
                .map((v) => (
                  <div key={v.id}>
                    <h3>{v.titre}</h3>
                    <a
                      className="text-link"
                      href={v.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Voir la vidéo <Icon name="play" size={16} />
                    </a>
                  </div>
                ))}
            </div>
          </div>
        )}
        <DeleteAccount />
      </div>
      {edit && <ProfileEditor onClose={() => setEdit(false)} />}
    </div>
  );
}

const STATUS_LABEL: Record<ModerationStatus, string> = {
  pending: "En ligne sous peu",
  approved: "Publiée",
  rejected: "Retirée par l’équipe",
};

function videoStatus(v: TalentVideoRow): { label: string; tone: string } {
  if (isUpload(v) && v.processing_status !== "ready")
    return v.processing_status === "failed"
      ? { label: v.processing_error || "Échec de la conversion", tone: "rejected" }
      : { label: "Conversion en cours…", tone: "pending" };
  return { label: STATUS_LABEL[v.moderation_status], tone: v.moderation_status };
}

function MyVideos({ userId }: { userId: string }) {
  const [videos, setVideos] = useState<TalentVideoRow[] | null>(null);
  const [links, setLinks] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<"file" | "link">("file");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const refresh = async () => {
    const list = await videoService.listMine(userId);
    const ready = list.filter((v) => isUpload(v) && v.processing_status === "ready");
    setLinks(
      await videoService.signedUrls(
        ready.flatMap((v) => [v.storage_path, v.thumbnail_path || ""]),
      ),
    );
    setVideos(list);
  };
  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);
  // Rafraîchit tant qu'une vidéo est en cours de conversion.
  const converting = (videos || []).some(
    (v) => isUpload(v) && ["uploaded", "processing"].includes(v.processing_status),
  );
  useEffect(() => {
    if (!converting) return;
    const timer = setInterval(refresh, 10000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [converting]);

  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const input = {
      title: String(d.get("title") || ""),
      videoType: String(d.get("type") || "highlights"),
    };
    setBusy(true);
    setMessage("");
    let error: string | null;
    try {
      if (mode === "file") {
        const file = d.get("file");
        if (!(file instanceof File) || !file.size) {
          error = "Choisis une vidéo.";
        } else {
          setProgress(0);
          ({ error } = await videoService.uploadFile(
            userId,
            file,
            input,
            setProgress,
          ));
        }
      } else {
        ({ error } = await videoService.add(userId, {
          ...input,
          url: String(d.get("url") || ""),
        }));
      }
    } catch (err) {
      // Ne jamais laisser le formulaire bloqué sur « Envoi en cours… ».
      error = `L’envoi a échoué (${err instanceof Error ? err.message : "erreur inconnue"}). Réessaie, ou envoie-nous une capture de ce message.`;
    }
    setProgress(null);
    setBusy(false);
    setIsError(Boolean(error));
    if (error) {
      setMessage(error);
      return;
    }
    form.reset();
    setMessage(
      mode === "file"
        ? "Vidéo reçue ! Elle est en cours de conversion et sera en ligne sur ton passeport dans quelques minutes."
        : "Vidéo publiée sur ton passeport !",
    );
    refresh();
  };

  const remove = async (v: TalentVideoRow) => {
    if (!confirm(`Supprimer « ${v.title} » ?`)) return;
    const { error } = await videoService.remove(v.id);
    if (error) {
      setIsError(true);
      setMessage(error);
      return;
    }
    invalidateRealTalents();
    refresh();
  };

  return (
    <div className="account-panel">
      <h2>Montre ce que tu sais faire.</h2>
      <p>
        Envoie une vidéo filmée avec ton téléphone ({MAX_VIDEO_MINUTES} minutes
        maximum, 300 Mo maximum). Chaque vidéo est vérifiée par l’équipe avant
        d’apparaître sur ton passeport.
      </p>
      <div className="pills">
        <button
          type="button"
          className={mode === "file" ? "active" : ""}
          aria-pressed={mode === "file"}
          onClick={() => setMode("file")}
        >
          Depuis mon téléphone
        </button>
        <button
          type="button"
          className={mode === "link" ? "active" : ""}
          aria-pressed={mode === "link"}
          onClick={() => setMode("link")}
        >
          Lien YouTube / Vimeo
        </button>
      </div>
      <form onSubmit={add}>
        <label>
          Titre
          <input
            name="title"
            required
            maxLength={120}
            placeholder="Match contre…, entraînement, compilation…"
          />
        </label>
        <label>
          Type
          <select name="type" defaultValue="highlights">
            {VIDEO_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        {mode === "file" ? (
          <label>
            Vidéo
            <input name="file" type="file" accept="video/*" required />
          </label>
        ) : (
          <label>
            Lien YouTube ou Vimeo
            <input
              name="url"
              type="url"
              required
              placeholder="https://youtu.be/…"
            />
          </label>
        )}
        {progress !== null && (
          <div className="upload-progress" role="status">
            <progress value={progress} max={1} />
            <span>Envoi : {Math.round(progress * 100)} %</span>
          </div>
        )}
        <button className="btn btn-green" type="submit" disabled={busy}>
          {busy ? "Envoi en cours…" : "Envoyer ma vidéo"}{" "}
          <Icon name="video" size={18} />
        </button>
        {busy && mode === "file" && (
          <p className="demo-note">
            Garde cette page ouverte jusqu’à la fin de l’envoi.
          </p>
        )}
      </form>
      {message && (
        <p
          role={isError ? "alert" : "status"}
          className={isError ? "form-error" : "feedback"}
        >
          {message}
        </p>
      )}
      <div className="my-videos">
        {videos === null ? (
          <p>Chargement…</p>
        ) : videos.length === 0 ? (
          <p>Aucune vidéo pour le moment.</p>
        ) : (
          videos.map((v) => {
            const parsed = isUpload(v) ? null : parseRow(v);
            const thumb = isUpload(v)
              ? v.thumbnail_path && links[v.thumbnail_path]
              : parsed && thumbnailUrl(parsed);
            const open = isUpload(v) ? links[v.storage_path] : v.storage_path;
            const status = videoStatus(v);
            return (
              <div className="my-video" key={v.id}>
                {thumb ? (
                  <img src={thumb} alt="" loading="lazy" />
                ) : (
                  <span className="my-video-thumb">
                    <Icon name="video" size={26} />
                  </span>
                )}
                <div>
                  <h3>{v.title}</h3>
                  <span className={`video-status video-status-${status.tone}`}>
                    {status.label}
                  </span>
                </div>
                <div className="my-video-actions">
                  {open && (
                    <a
                      className="text-link"
                      href={open}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Voir <Icon name="play" size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="reset-link"
                    onClick={() => remove(v)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function ProfileEditor({ onClose }: { onClose: () => void }) {
  const auth = useAuth();
  const talent = auth.currentTalent;
  const isTalent = auth.role !== "professional" && auth.role !== "organization";
  const live = isSupabaseConfigured && Boolean(auth.user);
  // sport_id est obligatoire en base : une discipline connue = ligne existante.
  const hasRow = Boolean(talent.discipline);
  const [sports, setSports] = useState<Lookup[]>([]);
  const [regions, setRegions] = useState<Lookup[]>([]);
  const [positions, setPositions] = useState<Lookup[]>([]);
  const [sportId, setSportId] = useState("");
  const [positionId, setPositionId] = useState("");
  const [regionId, setRegionId] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // Talent mineur : son représentant légal reçoit les demandes de contact.
  const minor = isTalent && talent.age > 0 && talent.age < 18;
  const [guardian, setGuardian] = useState<{ name: string; email: string } | null>(null);
  useEffect(() => {
    if (live && minor) messageService.getMyGuardian().then(setGuardian);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!live || !isTalent) return;
    Promise.all([lookupService.getSports(), lookupService.getRegions()]).then(
      ([s, r]) => {
        setSports(s);
        setRegions(r);
        setSportId(
          s.find((x) => x.name === talent.discipline)?.id || s[0]?.id || "",
        );
        setRegionId(r.find((x) => x.name === talent.region)?.id || "");
      },
    );
    // Préremplissage unique à l'ouverture.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!live || !sportId) return;
    lookupService.getPositions(sportId).then((list) => {
      setPositions(list);
      setPositionId((prev) =>
        list.some((p) => p.id === prev)
          ? prev
          : list.find((p) => p.name === talent.poste)?.id || "",
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sportId]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = (k: string) => String(d.get(k) || "").trim();
    const num = (k: string) => (text(k) ? Number(text(k)) : null);
    if (!live) {
      auth.updateCurrentTalent({
        prenom: text("prenom"),
        nom: text("nom"),
        ville: text("ville"),
        bio: text("bio"),
      });
      onClose();
      return;
    }
    setSaving(true);
    setError("");
    const userId = auth.user!.id;
    const { error: saveErr } = await myProfileService.saveMyProfile(
      userId,
      {
        firstName: text("prenom"),
        lastName: text("nom"),
        sportId,
        positionId,
        regionId,
        city: text("ville"),
        bio: text("bio"),
        heightCm: num("taille"),
        weightKg: num("poids"),
        dateOfBirth: text("dob") || undefined,
      },
      isTalent,
    );
    if (saveErr) {
      setSaving(false);
      setError(saveErr);
      return;
    }
    if (minor && guardian) {
      const gErr = await messageService.setMyGuardian(text("guardian_name"), text("guardian_email"));
      if (gErr) {
        setSaving(false);
        setError(gErr);
        return;
      }
    }
    const fresh = isTalent ? await myProfileService.getMyTalent(userId) : null;
    auth.updateCurrentTalent(
      fresh || { prenom: text("prenom"), nom: text("nom") },
    );
    invalidateRealTalents();
    setSaving(false);
    onClose();
  };

  return (
    <Modal title="Mon parcours, mes ambitions." onClose={onClose}>
      <form onSubmit={submit}>
        <label>
          Prénom
          <input required name="prenom" defaultValue={talent.prenom} />
        </label>
        <label>
          Nom
          <input required name="nom" defaultValue={talent.nom} />
        </label>
        {live && isTalent && (
          <>
            {!hasRow && (
              <label>
                Date de naissance
                <input
                  required
                  type="date"
                  name="dob"
                  max={new Date().toISOString().slice(0, 10)}
                />
              </label>
            )}
            <label>
              Discipline
              <select
                value={sportId}
                onChange={(e) => setSportId(e.target.value)}
                required
              >
                {sports.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            {positions.length > 0 && (
              <label>
                Poste / spécialité
                <select
                  value={positionId}
                  onChange={(e) => setPositionId(e.target.value)}
                >
                  <option value="">Non précisé</option>
                  {positions.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Région
              <select
                value={regionId}
                onChange={(e) => setRegionId(e.target.value)}
                required
              >
                <option value="">Choisir</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}
        {isTalent && (
          <label>
            Ville
            <input required name="ville" defaultValue={talent.ville} />
          </label>
        )}
        {live && isTalent && (
          <>
            <label>
              Taille (cm)
              <input
                type="number"
                name="taille"
                min={100}
                max={230}
                defaultValue={talent.taille || ""}
              />
            </label>
            <label>
              Poids (kg)
              <input
                type="number"
                name="poids"
                min={30}
                max={200}
                defaultValue={talent.poids || ""}
              />
            </label>
          </>
        )}
        {isTalent && (
          <label>
            Mon histoire
            <textarea
              name="bio"
              defaultValue={talent.bio}
              rows={3}
              maxLength={600}
            />
          </label>
        )}
        {live && minor && guardian && (
          <fieldset className="guardian-fields">
            <legend>Mon représentant légal</legend>
            <p>
              Tu as moins de 18 ans : personne ne peut t’écrire directement. Les demandes de contact (clubs, recruteurs) sont envoyées par e-mail à ton représentant légal.
            </p>
            <label>
              Nom du représentant
              <input name="guardian_name" defaultValue={guardian.name} autoComplete="off" />
            </label>
            <label>
              E-mail du représentant
              <input type="email" name="guardian_email" defaultValue={guardian.email} autoComplete="off" />
            </label>
          </fieldset>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-green" type="submit" disabled={saving}>
          {saving
            ? "Enregistrement…"
            : live
              ? "Enregistrer"
              : "Enregistrer dans cette session"}{" "}
          <Icon />
        </button>
      </form>
    </Modal>
  );
}
