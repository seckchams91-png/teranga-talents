import { useEffect, useRef, ReactNode, KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { SportTalent } from "./data";
import { useSaved } from "../context/SavedContext";
import portraitImage from "../../assets/portraits-multisport.webp";
export function cycleTabs(
  event: KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
  select: (value: number) => void,
) {
  const offset = ["ArrowRight", "ArrowDown"].includes(event.key)
    ? 1
    : ["ArrowLeft", "ArrowUp"].includes(event.key)
      ? -1
      : 0;
  if (!offset && event.key !== "Home" && event.key !== "End") return;
  event.preventDefault();
  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? count - 1
        : (index + offset + count) % count;
  select(next);
  (
    event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[
      next
    ] as HTMLButtonElement | undefined
  )?.focus();
}
export function Icon({
  name = "arrow",
  size = 22,
}: {
  name?: string;
  size?: number;
}) {
  const shapes: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 5l7 7-7 7" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="m16 16 5 5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" />
        <path d="m8 11 3 3 5-5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18M5 6h14M5 18h14" />
      </>
    ),
    chart: (
      <>
        <path d="M5 20V12M12 20V8M19 20V3" strokeWidth="4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 21v-3a8 8 0 0 1 16 0v3" />
      </>
    ),
    building: (
      <>
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 9h1m4 0h1m-6 4h1m4 0h1" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 4 5v3" />
      </>
    ),
    home: <path d="M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10" />,
    news: (
      <>
        <path d="M4 5h13v14H6a2 2 0 0 1-2-2z" />
        <path d="M17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4" />
      </>
    ),
    bag: (
      <>
        <path d="M4 7h16l-1 14H5zM8 8V6a4 4 0 0 1 8 0v2" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    heart: <path d="M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6z" />,
    play: <path d="m9 5 11 7-11 7z" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4M17 3v4M3 11h18" />
      </>
    ),
    filter: (
      <>
        <path d="M3 6h18M3 12h18M3 18h18" />
        <circle cx="8" cy="6" r="2" />
        <circle cx="16" cy="12" r="2" />
        <circle cx="10" cy="18" r="2" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="m16 10 6-4v12l-6-4" />
      </>
    ),
    run: (
      <>
        <circle cx="15" cy="4" r="2" />
        <path d="m8 11 4-4 4 5 5 1M12 7l-2 8-5 6M10 15l6 2 1 5M8 11l-5 1" />
      </>
    ),
    ball: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2v20M5 4c9 4 9 12 0 16M19 4c-9 4-9 12 0 16" />
      </>
    ),
    boot: (
      <>
        <path d="m5 4 6 1 1 8 8 3 2 4H2V9zM6 8h5M6 11h5M3 20v2m5-2v2m6-2v2m5-2v2" />
      </>
    ),
    coach: (
      <>
        <circle cx="12" cy="5" r="3" />
        <path d="M6 22v-8l6-4 6 4v8M3 12l3 2M21 12l-3 2M12 10v12" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name] || shapes.arrow}
    </svg>
  );
}
// Panneaux du visuel multisport, par discipline (illustration, pas une personne).
export const SPORT_PANEL: Record<string, number> = {
  Football: 0,
  Athlétisme: 1,
  Lutte: 2,
  Basketball: 3,
};

export function SportIllustration({
  sport,
  className = "",
}: {
  sport: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Illustration ${sport}`}
      className={`athlete-photo ${className}`}
      style={{
        backgroundImage: `url(${portraitImage})`,
        backgroundPosition: `${((SPORT_PANEL[sport] ?? 0) * 100) / 3}% 24%`,
      }}
    />
  );
}

export function Photo({
  talent,
  className = "",
}: {
  talent: SportTalent;
  className?: string;
}) {
  return talent.panel >= 0 ? (
    <div
      role="img"
      aria-label={`Portrait illustratif de ${talent.name}`}
      className={`athlete-photo ${className}`}
      style={{
        backgroundImage: `url(${portraitImage})`,
        backgroundPosition: `${(talent.panel * 100) / 3}% 24%`,
      }}
    />
  ) : (
    <img
      className={`athlete-photo legacy-photo ${className}`}
      src={talent.photo}
      alt={talent.name}
      loading="lazy"
    />
  );
}
export function TalentCard({ talent }: { talent: SportTalent }) {
  const { isTalentSaved, toggleSaveTalent } = useSaved();
  const saved = isTalentSaved(talent.id);
  const previewRef = useRef<HTMLVideoElement>(null);
  const preview = () => {
    if (
      matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      previewRef.current?.play().catch(() => {});
  };
  return (
    <article
      className="talent-card"
      onMouseEnter={preview}
      onMouseLeave={() => previewRef.current?.pause()}
    >
      <div className="talent-image">
        <Link to={`/talents/${talent.slug}`} tabIndex={-1} aria-hidden="true">
          <Photo talent={talent} />
        </Link>
        {talent.video && /\.(mp4|webm)(\?|$)/i.test(talent.video.url) && (
          <video
            ref={previewRef}
            src={talent.video.url}
            poster={talent.video.poster}
            muted
            loop
            playsInline
            preload="none"
            className="talent-preview"
          />
        )}
        <span className="sport-tag">{talent.sport}</span>
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          onClick={() => toggleSaveTalent(talent.id)}
          aria-label={`${saved ? "Retirer" : "Enregistrer"} ${talent.name}`}
          aria-pressed={saved}
        >
          <Icon name="heart" size={18} />
        </button>
        {talent.demo && (
          <span className="photo-caption">Portrait illustratif</span>
        )}
      </div>
      <div className="talent-copy">
        <div className="talent-name">
          <h3>
            <Link to={`/talents/${talent.slug}`}>{talent.name}</Link>
          </h3>
          {talent.verified && (
            <span
              title={talent.demo ? "Vérification simulée" : "Profil vérifié"}
              className="verified-dot"
            >
              <Icon name="check" size={12} />
            </span>
          )}
        </div>
        <p>
          {talent.age >= 5 && (<>{talent.age} ans <span>·</span> </>)}{talent.city}, Sénégal
        </p>
        <div className="talent-specialty">{talent.specialty}</div>
        <small>{talent.club}</small>
        <div className="sport-stats">
          {talent.stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <Link className="card-link" to={`/talents/${talent.slug}`}>
          Voir le passeport sportif <Icon size={17} />
        </Link>
      </div>
    </article>
  );
}
export function SectionHeading({
  number,
  label,
  title,
  accent,
  text,
  to,
  cta,
}: {
  number: string;
  label: string;
  title: string;
  accent?: string;
  text?: string;
  to?: string;
  cta?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span> {label}
        </p>
        <h2>
          {title}
          {accent && (
            <>
              <br />
              <em>{accent}</em>
            </>
          )}
        </h2>
        {text && <p className="section-intro">{text}</p>}
      </div>
      {to && (
        <Link className="text-link" to={to}>
          {cta || "Tout découvrir"} <Icon size={18} />
        </Link>
      )}
    </div>
  );
}
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.08,
      },
    );
    el.classList.add("will-reveal");
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`premium-reveal ${className}`}>
      {children}
    </div>
  );
}
export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    ref.current?.showModal();
    return () => {
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="premium-modal"
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <button className="modal-close" onClick={onClose} aria-label="Fermer">
        <Icon name="close" />
      </button>
      <p className="eyebrow">Teranga Talents</p>
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}
export function EmptyState({
  title = "Aucun résultat pour le moment.",
  onReset,
}: {
  title?: string;
  onReset?: () => void;
}) {
  return (
    <div className="empty-state">
      <Icon name="search" size={34} />
      <h3>{title}</h3>
      <p>
        Cette discipline est prête à accueillir ses premiers profils. Essayez
        d’autres critères.
      </p>
      {onReset && (
        <button className="btn btn-dark" onClick={onReset}>
          Réinitialiser les filtres <Icon size={18} />
        </button>
      )}
      <Link className="text-link" to="/inscription">
        Créer mon profil <Icon size={18} />
      </Link>
    </div>
  );
}
