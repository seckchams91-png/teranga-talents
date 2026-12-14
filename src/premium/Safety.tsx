import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { REPORT_REASONS, ReportRow, ReportTarget, safetyService } from "../services/safetyService";
import { Modal } from "./ui";

// « Signaler » : sur une vidéo, une photo, un message ou un profil.
export function ReportButton({
  type,
  targetId,
  label,
  className = "",
}: {
  type: ReportTarget;
  targetId: string;
  label: string;
  className?: string;
}) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("inapproprie");
  const [details, setDetails] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || state === "busy") return;
    setState("busy");
    const err = await safetyService.report(user.id, type, targetId, label, reason, details);
    if (err) {
      setError(err);
      setState("idle");
    } else setState("done");
  };

  return (
    <>
      <button type="button" className={`report-link ${className}`} onClick={() => setOpen(true)}>
        Signaler
      </button>
      {open && (
        <Modal title="Signaler un contenu" onClose={() => setOpen(false)}>
          {!user ? (
            <p>
              <Link to="/connexion">Connecte-toi</Link> pour signaler ce contenu, ou écris à{" "}
              <a href="mailto:compte@ttalent.pro">compte@ttalent.pro</a>.
            </p>
          ) : state === "done" ? (
            <p role="status">Merci. L’équipe examine ce signalement et retire tout contenu contraire aux règles sous 24 h.</p>
          ) : (
            <form onSubmit={submit} className="contact-form">
              <p className="report-target">« {label} »</p>
              <fieldset className="report-reasons">
                <legend>Pourquoi signales-tu ce contenu ?</legend>
                {REPORT_REASONS.map(([id, text]) => (
                  <label key={id}>
                    <input type="radio" name="reason" value={id} checked={reason === id} onChange={() => setReason(id)} />
                    {text}
                  </label>
                ))}
              </fieldset>
              <label htmlFor="report-details">Précisions (facultatif)</label>
              <textarea id="report-details" rows={3} maxLength={1000} value={details} onChange={(e) => setDetails(e.target.value)} />
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="btn btn-green" disabled={state === "busy"}>
                {state === "busy" ? "Envoi…" : "Envoyer le signalement"}
              </button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}

// « Bloquer » : par identifiant de compte (messagerie) ou par passeport (slug).
export function BlockButton({
  userId,
  talentSlug,
  name,
  onBlocked,
}: {
  userId?: string;
  talentSlug?: string;
  name: string;
  onBlocked?: () => void;
}) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  if (!user) return null;
  const confirm = async () => {
    setBusy(true);
    const err = userId ? await safetyService.blockUser(user.id, userId) : await safetyService.blockTalent(talentSlug || "");
    setBusy(false);
    if (err) return setError(err);
    setDone(true);
    onBlocked?.();
  };
  return (
    <>
      <button type="button" className="report-link" onClick={() => setOpen(true)}>
        Bloquer
      </button>
      {open && (
        <Modal title={`Bloquer ${name}`} onClose={() => setOpen(false)}>
          {done ? (
            <p role="status">{name} est bloqué : vous ne pourrez plus vous écrire, et ses photos et vidéos ne s’afficheront plus pour toi.</p>
          ) : (
            <div className="contact-form">
              <p>
                Vous ne pourrez plus vous écrire, vos conversations seront masquées et ses photos et vidéos ne
                s’afficheront plus pour toi. {name} n’est pas prévenu.
              </p>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button type="button" className="btn btn-danger" onClick={confirm} disabled={busy}>
                {busy ? "Blocage…" : "Bloquer"}
              </button>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}

// Comptes bloqués par le membre connecté (pour masquer leurs contenus).
let blockCache: { user: string; ids: Set<string> } | null = null;
export function useBlockedIds() {
  const { user } = useAuth();
  const [ids, setIds] = useState<Set<string>>(() =>
    user && blockCache && blockCache.user === user.id ? blockCache.ids : new Set(),
  );
  useEffect(() => {
    if (!user) return setIds(new Set());
    safetyService.myBlocks(user.id).then((l) => {
      blockCache = { user: user.id, ids: new Set(l) };
      setIds(blockCache.ids);
    });
  }, [user]);
  return ids;
}

const REASON_LABEL = Object.fromEntries(REPORT_REASONS);
const TYPE_LABEL: Record<ReportTarget, string> = { video: "Vidéo", photo: "Photo", message: "Message", profile: "Profil" };

// Administration : signalements à traiter.
export function ReportsList() {
  const [open, setOpen] = useState(true);
  const [rows, setRows] = useState<ReportRow[] | null>(null);
  useEffect(() => {
    setRows(null);
    safetyService.listReports(open).then(setRows);
  }, [open]);
  const handled = async (r: ReportRow) => {
    if (!(await safetyService.markHandled(r.id))) setRows((l) => (l || []).filter((x) => x.id !== r.id));
  };
  const link = (r: ReportRow) =>
    r.target_type === "video" ? "/admin/moderation" : r.target_type === "photo" ? "/admin/photos" : r.target_type === "profile" ? `/talents/${r.target_id}` : null;
  return (
    <>
      <div className="pills">
        <button className={open ? "active" : ""} aria-pressed={open} onClick={() => setOpen(true)}>À traiter</button>
        <button className={!open ? "active" : ""} aria-pressed={!open} onClick={() => setOpen(false)}>Traités</button>
      </div>
      {rows === null ? (
        <p>Chargement…</p>
      ) : rows.length === 0 ? (
        <div className="account-panel"><h2>Aucun signalement.</h2></div>
      ) : (
        <ul className="reports-list">
          {rows.map((r) => (
            <li key={r.id}>
              <div>
                <strong>{TYPE_LABEL[r.target_type]}</strong> · {REASON_LABEL[r.reason] || r.reason} ·{" "}
                {new Date(r.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}
                <p>« {r.target_label || r.target_id} »</p>
                {r.details && <p className="report-details">{r.details}</p>}
              </div>
              <div className="moderation-actions">
                {link(r) && <Link className="btn btn-outline" to={link(r)!}>Voir</Link>}
                {open && <button className="btn btn-green" onClick={() => handled(r)}>Marquer comme traité</button>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
