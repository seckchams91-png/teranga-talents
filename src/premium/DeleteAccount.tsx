import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { Modal } from "./ui";

// Suppression définitive du compte (exigée par Google Play et l'App Store).
export function DeleteAccount() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!isSupabaseConfigured) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (typed.trim().toUpperCase() !== "SUPPRIMER" || busy) return;
    setBusy(true);
    setError("");
    const { error: err } = await (supabase as any).rpc("delete_my_account");
    if (err) {
      setBusy(false);
      setError("Suppression impossible pour le moment. Réessaie ou écris à compte@ttalent.pro.");
      return;
    }
    await Promise.resolve(logout()).catch(() => {});
    navigate("/", { replace: true });
  };

  return (
    <div className="delete-account">
      <button type="button" className="text-link danger-link" onClick={() => setOpen(true)}>
        Supprimer mon compte
      </button>
      {open && (
        <Modal title="Supprimer mon compte" onClose={() => !busy && setOpen(false)}>
          <form onSubmit={submit} className="contact-form">
            <p>
              Cette action est définitive. Ton compte, ton profil, tes vidéos, tes photos, tes messages et
              tes candidatures seront effacés, et ne pourront pas être récupérés.
            </p>
            <label htmlFor="delete-confirm">
              Pour confirmer, écris <strong>SUPPRIMER</strong>
            </label>
            <input
              id="delete-confirm"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              disabled={busy}
            />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="btn btn-danger" disabled={busy || typed.trim().toUpperCase() !== "SUPPRIMER"}>
              {busy ? "Suppression…" : "Supprimer définitivement"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
