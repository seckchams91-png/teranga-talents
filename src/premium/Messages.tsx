import { FormEvent, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ConversationSummary,
  MAX_MESSAGE,
  Message,
  messageService,
} from "../services/messageService";
import { Icon } from "./ui";
import { BlockButton, ReportButton } from "./Safety";

const time = (iso: string) => {
  const d = new Date(iso);
  const today = new Date().toDateString() === d.toDateString();
  return today
    ? d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
};

// Nombre de messages non lus (badge du menu), tenu à jour en temps réel.
export function useUnreadCount() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!user) return setCount(0);
    const refresh = () =>
      messageService
        .listConversations()
        .then((l) => setCount(l.reduce((n, c) => n + c.unread, 0)));
    refresh();
    const stop = messageService.subscribe((m) => m.sender_id !== user.id && refresh());
    window.addEventListener("tt-messages-read", refresh);
    return () => {
      stop();
      window.removeEventListener("tt-messages-read", refresh);
    };
  }, [user]);
  return count;
}

export function Messages() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const active = params.get("c");
  const [list, setList] = useState<ConversationSummary[] | null>(null);
  const [thread, setThread] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  const refreshList = () => messageService.listConversations().then(setList);
  useEffect(() => {
    refreshList();
  }, []);

  // Fil de la conversation ouverte + lecture.
  useEffect(() => {
    setThread([]);
    setError("");
    if (!active) return;
    messageService.listMessages(active).then(setThread);
    messageService.markRead(active).then(() => {
      window.dispatchEvent(new Event("tt-messages-read"));
      refreshList();
    });
  }, [active]);

  // Temps réel : message reçu dans la conversation ouverte ou ailleurs.
  useEffect(() => {
    if (!user) return;
    return messageService.subscribe((m) => {
      if (m.conversation_id === active) {
        setThread((t) => (t.some((x) => x.id === m.id) ? t : [...t, m]));
        if (m.sender_id !== user.id)
          messageService.markRead(m.conversation_id).then(() =>
            window.dispatchEvent(new Event("tt-messages-read")),
          );
      }
      refreshList();
    });
  }, [active, user]);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [thread.length]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!active || !user || !draft.trim() || sending) return;
    setSending(true);
    const { message, error } = await messageService.send(active, user.id, draft);
    setSending(false);
    if (error) return setError(error);
    setError("");
    setDraft("");
    if (message) setThread((t) => (t.some((x) => x.id === message.id) ? t : [...t, message]));
    refreshList();
  };

  const current = list?.find((c) => c.id === active);
  return (
    <div className="premium inner-page messages-page">
      <div className="container">
        <p className="eyebrow">Messagerie</p>
        <h1>MES MESSAGES.</h1>
        <div className={`messages-layout ${active ? "has-thread" : ""}`}>
          <aside className="messages-list" aria-label="Mes conversations">
            {list === null ? (
              <p role="status">Chargement…</p>
            ) : list.length === 0 ? (
              <div className="messages-empty">
                <p>Aucune conversation pour le moment.</p>
                <p>Ouvre le profil d’un talent et clique sur « Envoyer un message ».</p>
                <Link className="btn btn-green" to="/talents">
                  Découvrir les talents <Icon />
                </Link>
              </div>
            ) : (
              list.map((c) => (
                <button
                  key={c.id}
                  className={c.id === active ? "active" : ""}
                  aria-current={c.id === active ? "true" : undefined}
                  onClick={() => setParams({ c: c.id })}
                >
                  <span className="messages-avatar" aria-hidden="true">
                    {c.other_avatar ? <img src={c.other_avatar} alt="" /> : c.other_name.slice(0, 1)}
                  </span>
                  <span className="messages-meta">
                    <strong>{c.other_name}</strong>
                    <small>
                      {c.last_message
                        ? `${c.last_sender_is_me ? "Toi : " : ""}${c.last_message}`
                        : "Nouvelle conversation"}
                    </small>
                  </span>
                  <span className="messages-side">
                    <small>{time(c.last_message_at)}</small>
                    {c.unread > 0 && <b aria-label={`${c.unread} non lu(s)`}>{c.unread}</b>}
                  </span>
                </button>
              ))
            )}
          </aside>

          <section className="messages-thread" aria-label="Conversation">
            {!active ? (
              <p className="messages-placeholder">Choisis une conversation.</p>
            ) : (
              <>
                <header>
                  <button className="messages-back" onClick={() => setParams({})} aria-label="Retour aux conversations">
                    ←
                  </button>
                  <strong>{current?.other_name || "Conversation"}</strong>
                  {current?.other_talent_slug && (
                    <Link to={`/talents/${current.other_talent_slug}`}>Voir le passeport</Link>
                  )}
                  {current && (
                    <BlockButton
                      userId={current.other_id}
                      name={current.other_name}
                      onBlocked={() => {
                        setParams({});
                        refreshList();
                      }}
                    />
                  )}
                </header>
                <div className="messages-scroll" aria-live="polite">
                  {thread.length === 0 && (
                    <p className="messages-placeholder">
                      Présente-toi et explique pourquoi tu écris. Reste courtois : les échanges sont encadrés par la charte Teranga Talents.
                    </p>
                  )}
                  {thread.map((m) => (
                    <div key={m.id} className={`bubble ${m.sender_id === user?.id ? "mine" : ""}`}>
                      <p>{m.body}</p>
                      <small>
                        {time(m.created_at)}
                        {m.sender_id !== user?.id && (
                          <ReportButton type="message" targetId={m.id} label={m.body.slice(0, 200)} className="bubble-report" />
                        )}
                      </small>
                    </div>
                  ))}
                  <div ref={bottom} />
                </div>
                <form className="messages-compose" onSubmit={send}>
                  <label className="visually-hidden" htmlFor="message-draft">Ton message</label>
                  <textarea
                    id="message-draft"
                    value={draft}
                    maxLength={MAX_MESSAGE}
                    rows={2}
                    placeholder="Écris ton message…"
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        e.currentTarget.form?.requestSubmit();
                      }
                    }}
                  />
                  <button className="btn btn-green" disabled={sending || !draft.trim()}>
                    {sending ? "Envoi…" : "Envoyer"}
                  </button>
                </form>
                {error && <p className="feedback error" role="alert">{error}</p>}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
