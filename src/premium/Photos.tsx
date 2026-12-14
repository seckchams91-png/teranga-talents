import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PhotoRow, photoService, photoUrl } from "../services/photoService";
import { Icon } from "./ui";
import { ReportButton } from "./Safety";

const date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

// Mon espace : publier et gérer mes photos (tout compte connecté).
export function MyPhotos() {
  const { user } = useAuth();
  const [list, setList] = useState<PhotoRow[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; error: boolean } | null>(null);
  const refresh = () => user && photoService.listMine(user.id).then(setList);
  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);
  if (!user) return null;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const files = (data.getAll("photos") as File[]).filter((f) => f.size > 0).slice(0, 10);
    if (!files.length) return;
    setBusy(true);
    setMsg(null);
    let ok = 0;
    for (const f of files) {
      const { error } = await photoService.upload(user.id, f, String(data.get("caption") || ""));
      if (error) {
        setMsg({ text: error, error: true });
        break;
      }
      ok++;
    }
    setBusy(false);
    if (ok) {
      form.reset();
      setMsg({ text: ok > 1 ? `${ok} photos publiées !` : "Photo publiée !", error: false });
      refresh();
    }
  };

  const remove = async (p: PhotoRow) => {
    if (!confirm("Supprimer cette photo ?")) return;
    const { error } = await photoService.remove(p.id);
    if (error) setMsg({ text: error, error: true });
    else setList((l) => (l || []).filter((x) => x.id !== p.id));
  };

  return (
    <div className="account-panel my-photos">
      <h2>Montre-toi en images.</h2>
      <p>Entraînements, matchs, podiums, coulisses : tes photos apparaissent sur l’accueil et sur ton passeport.</p>
      <form onSubmit={submit} className="photo-form">
        <label>
          Photos (jusqu’à 10 à la fois, 10 Mo max chacune)
          <input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple required disabled={busy} />
        </label>
        <label>
          Légende (facultatif)
          <input name="caption" maxLength={200} placeholder="Ex. : Finale régionale à Thiès" disabled={busy} />
        </label>
        <button className="btn btn-green" disabled={busy}>
          {busy ? "Publication…" : "Publier"} <Icon />
        </button>
      </form>
      {msg && (
        <p className={msg.error ? "form-error" : "feedback"} role={msg.error ? "alert" : "status"}>
          {msg.text}
        </p>
      )}
      {list && list.length > 0 && (
        <div className="photo-grid">
          {list.map((p) => (
            <figure key={p.id}>
              <img src={photoUrl(p.storage_path)} alt={p.caption || "Ma photo"} loading="lazy" />
              <figcaption>
                <span>{p.moderation_status === "rejected" ? "Retirée par l’équipe" : date(p.created_at)}</span>
                <button type="button" className="text-link" onClick={() => remove(p)}>
                  Supprimer
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

// Mur des dernières photos (accueil) ou photos d'un talent (passeport).
export function PhotoWall({ talentSlug, limit = 12 }: { talentSlug?: string; limit?: number }) {
  const [list, setList] = useState<PhotoRow[] | null>(null);
  const [shown, setShown] = useState(limit);
  const [open, setOpen] = useState<PhotoRow | null>(null);
  useEffect(() => {
    photoService.latest(talentSlug ? 60 : 96, talentSlug).then(setList);
  }, [talentSlug]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!list) return <p role="status">Chargement des photos…</p>;
  if (!list.length)
    return talentSlug ? (
      <p>Aucune photo publiée pour le moment.</p>
    ) : (
      <div className="account-panel">
        <h2>Les premières photos arrivent.</h2>
        <Link className="btn btn-green" to="/dashboard?tab=photos">
          Publier mes photos <Icon />
        </Link>
      </div>
    );
  return (
    <>
      <div className="photo-grid">
        {list.slice(0, shown).map((p) => (
          <figure key={p.id}>
            <button type="button" className="photo-open" onClick={() => setOpen(p)} aria-label={`Agrandir : ${p.caption || "photo"}`}>
              <img src={photoUrl(p.storage_path)} alt={p.caption || `Photo de ${p.author_name}`} loading="lazy" />
            </button>
            <figcaption>
              {p.caption && <span>{p.caption}</span>}
              {!talentSlug &&
                (p.talent_slug ? (
                  <Link to={`/talents/${p.talent_slug}`}>{p.author_name}</Link>
                ) : (
                  <small>{p.author_name}</small>
                ))}
              <ReportButton type="photo" targetId={p.id} label={p.caption || `Photo de ${p.author_name}`} />
            </figcaption>
          </figure>
        ))}
      </div>
      {list.length > shown && (
        <button className="btn btn-dark video-more" onClick={() => setShown(shown + limit)}>
          Voir plus de photos <Icon />
        </button>
      )}
      {open && (
        <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={open.caption || "Photo"} onClick={() => setOpen(null)}>
          <img src={photoUrl(open.storage_path)} alt={open.caption || `Photo de ${open.author_name}`} />
          <p>
            {open.caption}
            {open.caption && " · "}
            {open.author_name}
          </p>
          <button type="button" className="modal-close" aria-label="Fermer" onClick={() => setOpen(null)}>
            <Icon name="close" />
          </button>
        </div>
      )}
    </>
  );
}

// Administration : retirer (ou republier) une photo.
export function PhotoModerationList() {
  const [status, setStatus] = useState<"approved" | "rejected">("approved");
  const [rows, setRows] = useState<PhotoRow[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    setRows(null);
    photoService.listForModeration(status).then(setRows);
  }, [status]);
  const decide = async (p: PhotoRow, next: "approved" | "rejected") => {
    const { error: err } = await photoService.setStatus(p.id, next);
    if (err) return setError(err);
    setError("");
    setRows((l) => (l || []).filter((x) => x.id !== p.id));
  };
  return (
    <>
      <div className="pills">
        {(["approved", "rejected"] as const).map((s) => (
          <button key={s} className={status === s ? "active" : ""} aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s === "approved" ? "Publiées" : "Retirées"}
          </button>
        ))}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {rows === null ? (
        <p>Chargement…</p>
      ) : rows.length === 0 ? (
        <div className="account-panel"><h2>Rien à traiter ici.</h2></div>
      ) : (
        <div className="photo-grid">
          {rows.map((p) => (
            <figure key={p.id}>
              <img src={photoUrl(p.storage_path)} alt={p.caption || "Photo"} loading="lazy" />
              <figcaption>
                <span>{p.caption || date(p.created_at)}</span>
                <button type="button" className="btn btn-outline" onClick={() => decide(p, status === "approved" ? "rejected" : "approved")}>
                  {status === "approved" ? "Retirer" : "Republier"}
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}
