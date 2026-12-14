import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  embedUrl,
  isUpload,
  ModerationStatus,
  parseRow,
  TalentVideoRow,
  VIDEO_TYPES,
  videoService,
} from "../services/videoService";
import { invalidateRealTalents } from "./useTalents";
import { invalidateOpportunities } from "./Opportunities";
import { lookupService } from "../services/lookupService";
import {
  opportunityService,
  OrganizationRow,
} from "../services/opportunityService";
import { Icon } from "./ui";
import { PhotoModerationList } from "./Photos";
import { ReportsList } from "./Safety";

type Row = TalentVideoRow & { talentName: string; talentSlug: string };

export function AdminNav({ current }: { current: "videos" | "photos" | "reports" | "structures" | "traffic" }) {
  return (
    <nav className="admin-nav" aria-label="Administration">
      <p className="eyebrow">Administration</p>
      <Link to="/admin/statistiques" className={current === "traffic" ? "active" : ""} aria-current={current === "traffic" ? "page" : undefined}>Statistiques</Link>
      <Link
        to="/admin/moderation"
        className={current === "videos" ? "active" : ""}
        aria-current={current === "videos" ? "page" : undefined}
      >
        Vidéos
      </Link>
      <Link
        to="/admin/photos"
        className={current === "photos" ? "active" : ""}
        aria-current={current === "photos" ? "page" : undefined}
      >
        Photos
      </Link>
      <Link
        to="/admin/signalements"
        className={current === "reports" ? "active" : ""}
        aria-current={current === "reports" ? "page" : undefined}
      >
        Signalements
      </Link>
      <Link
        to="/admin/structures"
        className={current === "structures" ? "active" : ""}
        aria-current={current === "structures" ? "page" : undefined}
      >
        Structures
      </Link>
    </nav>
  );
}

export function NotAdmin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="premium inner-page container not-found">
      <h1>Espace réservé à l’équipe Teranga Talents.</h1>
      <p>
        {user?.displayName ? (
          <>
            Vous êtes connecté avec le compte{" "}
            <strong>{user.displayName}</strong>, qui n’est pas administrateur.
          </>
        ) : (
          "Le compte connecté n’est pas administrateur."
        )}{" "}
        Connectez-vous avec un compte administrateur.
      </p>
      <div className="moderation-actions">
        <button
          className="btn btn-green"
          onClick={async () => {
            await logout();
            navigate(`/connexion?next=${window.location.pathname}`);
          }}
        >
          Changer de compte <Icon />
        </button>
        <Link className="btn btn-outline" to="/">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}

export function StructureModeration() {
  const { role, loading } = useAuth();
  const [orgs, setOrgs] = useState<OrganizationRow[] | null>(null);
  const [regions, setRegions] = useState<{ id: string; name: string }[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (role !== "admin") return;
    opportunityService.listOrganizationsForAdmin().then(setOrgs);
    lookupService.getRegions().then(setRegions);
  }, [role]);
  if (loading) return null;
  if (role !== "admin") return <NotAdmin />;

  const setStatus = async (
    o: OrganizationRow,
    status: OrganizationRow["verification_status"],
  ) => {
    setError("");
    const { error: err } = await opportunityService.setOrganizationVerification(
      o.id,
      status,
    );
    if (err) {
      setError(err);
      return;
    }
    invalidateOpportunities();
    setOrgs((l) =>
      (l || []).map((x) =>
        x.id === o.id ? { ...x, verification_status: status } : x,
      ),
    );
  };

  return (
    <div className="premium inner-page moderation-page">
      <div className="container">
        <AdminNav current="structures" />
        <h1>VÉRIFICATION DES STRUCTURES.</h1>
        <p>
          Avant de vérifier une structure, assurez-vous qu’elle existe
          réellement (affiliation, contact direct). Ses offres affichent alors
          « Structure vérifiée ». Les offres d’une structure non vérifiée
          restent visibles avec un avertissement.
        </p>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {orgs === null ? (
          <p>Chargement…</p>
        ) : orgs.length === 0 ? (
          <div className="account-panel">
            <h2>Aucune structure inscrite pour le moment.</h2>
          </div>
        ) : (
          <div className="structure-offers">
            {orgs.map((o) => (
              <article className="structure-offer" key={o.id}>
                <div>
                  <span
                    className={`offer-status ${o.verification_status === "verified" ? "offer-status-published" : "offer-status-draft"}`}
                  >
                    {o.verification_status === "verified"
                      ? "Vérifiée"
                      : "Non vérifiée"}
                  </span>
                  <h3>{o.name}</h3>
                  <p>
                    {o.organization_type} · {o.city}
                    {regions.find((r) => r.id === o.region_id)
                      ? ` · ${regions.find((r) => r.id === o.region_id)!.name}`
                      : ""}
                  </p>
                  <p>
                    {[o.professional_email, o.professional_phone, o.website_url]
                      .filter(Boolean)
                      .join(" · ") || "Aucun contact renseigné"}
                  </p>
                </div>
                <div className="structure-offer-actions">
                  {o.verification_status === "verified" ? (
                    <button
                      className="btn btn-outline"
                      onClick={() => setStatus(o, "unverified")}
                    >
                      Retirer la vérification
                    </button>
                  ) : (
                    <button
                      className="btn btn-green"
                      onClick={() => setStatus(o, "verified")}
                    >
                      Vérifier <Icon name="check" size={16} />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const TABS: { status: ModerationStatus; label: string }[] = [
  { status: "approved", label: "Publiées" },
  { status: "rejected", label: "Retirées" },
];

export function VideoModeration() {
  const { role, loading } = useAuth();
  const [status, setStatus] = useState<ModerationStatus>("approved");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [links, setLinks] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const load = async () => {
    setRows(null);
    const list = await videoService.listForModeration(status);
    setLinks(
      await videoService.signedUrls(
        list
          .filter((v) => isUpload(v) && v.processing_status === "ready")
          .flatMap((v) => [v.storage_path, v.thumbnail_path || ""]),
      ),
    );
    setRows(list);
  };
  useEffect(() => {
    if (role === "admin") load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, status]);

  if (loading) return null;
  if (role !== "admin") return <NotAdmin />;

  const decide = async (v: Row, next: ModerationStatus) => {
    setError("");
    const { error: err } = await videoService.setStatus(v.id, next);
    if (err) {
      setError(err);
      return;
    }
    invalidateRealTalents();
    setRows((list) => (list || []).filter((r) => r.id !== v.id));
  };

  return (
    <div className="premium inner-page moderation-page">
      <div className="container">
        <AdminNav current="videos" />
        <h1>MODÉRATION DES VIDÉOS.</h1>
        <p>
          Les vidéos des talents sont publiées dès leur envoi, sans validation
          préalable. Retire ici toute vidéo qui ne montre pas le talent,
          contient quelque chose d’inapproprié ou ne respecte pas l’image des
          mineurs. Un e-mail te signale chaque nouvelle publication.
        </p>
        <div className="pills">
          {TABS.map((t) => (
            <button
              key={t.status}
              className={status === t.status ? "active" : ""}
              aria-pressed={status === t.status}
              onClick={() => setStatus(t.status)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {rows === null ? (
          <p>Chargement…</p>
        ) : rows.length === 0 ? (
          <div className="account-panel">
            <h2>Rien à traiter ici.</h2>
          </div>
        ) : (
          <div className="moderation-list">
            {rows.map((v) => {
              const upload = isUpload(v);
              const parsed = upload ? null : parseRow(v);
              const ready = !upload || v.processing_status === "ready";
              return (
                <article className="moderation-item" key={v.id}>
                  <div className="video-frame">
                    {upload ? (
                      ready && links[v.storage_path] ? (
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          src={links[v.storage_path]}
                          poster={
                            v.thumbnail_path ? links[v.thumbnail_path] : undefined
                          }
                        />
                      ) : (
                        <p>
                          {v.processing_status === "failed"
                            ? `Échec de la conversion : ${v.processing_error || ""}`
                            : "Conversion en cours…"}
                        </p>
                      )
                    ) : parsed ? (
                      <iframe
                        src={embedUrl(parsed)}
                        title={v.title}
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    ) : (
                      <p>Lien illisible : {v.storage_path}</p>
                    )}
                  </div>
                  <div className="moderation-meta">
                    <h3>{v.title}</h3>
                    <p>
                      {VIDEO_TYPES.find((t) => t.value === v.video_type)
                        ?.label || v.video_type}{" "}
                      ·{" "}
                      {v.talentSlug ? (
                        <Link to={`/talents/${v.talentSlug}`}>{v.talentName}</Link>
                      ) : (
                        v.talentName
                      )}{" "}
                      · {new Date(v.created_at).toLocaleDateString("fr-FR")}
                    </p>
                    <div className="moderation-actions">
                      {status !== "approved" && (
                        <button
                          className="btn btn-green"
                          onClick={() => decide(v, "approved")}
                          disabled={!ready}
                          title={ready ? undefined : "Attends la fin de la conversion"}
                        >
                          Republier <Icon name="check" size={16} />
                        </button>
                      )}
                      {status !== "rejected" && (
                        <button
                          className="btn btn-outline"
                          onClick={() => decide(v, "rejected")}
                        >
                          {status === "approved" ? "Retirer" : "Refuser"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function PhotoModeration() {
  const { role, loading } = useAuth();
  if (loading) return null;
  if (role !== "admin") return <NotAdmin />;
  return (
    <div className="premium inner-page moderation-page">
      <div className="container">
        <AdminNav current="photos" />
        <h1>MODÉRATION DES PHOTOS.</h1>
        <p>
          Les photos sont publiées dès leur envoi. Retire ici toute photo
          inappropriée ou qui ne respecte pas l’image des mineurs. Un e-mail te
          signale chaque nouvelle publication.
        </p>
        <PhotoModerationList />
      </div>
    </div>
  );
}

export function ReportModeration() {
  const { role, loading } = useAuth();
  if (loading) return null;
  if (role !== "admin") return <NotAdmin />;
  return (
    <div className="premium inner-page moderation-page">
      <div className="container">
        <AdminNav current="reports" />
        <h1>SIGNALEMENTS.</h1>
        <p>
          Contenus signalés par les membres. Retire la vidéo ou la photo concernée depuis sa page de
          modération, puis marque le signalement comme traité. Apple et Google demandent un traitement sous 24 h.
        </p>
        <ReportsList />
      </div>
    </div>
  );
}
