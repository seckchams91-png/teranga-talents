import brandLogo from "../../assets/brand/teranga-talent-logo.png";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SPORTS } from "./data";
import { Icon } from "./ui";
import { useUnreadCount } from "./Messages";
export function Brand() {
  return (
    <Link
      to="/"
      className="premium-brand"
      aria-label="Teranga Talents, accueil"
    >
      <img className="official-brand-logo" src={brandLogo} alt="Teranga Talent — Le futur c’est aujourd’hui" width="1204" height="690" />
    </Link>
  );
}
export function Navigation() {
  const [menu, setMenu] = useState(false);
  const [sports, setSports] = useState(false);
  const location = useLocation();
  const { loggedIn, role } = useAuth();
  const unread = useUnreadCount();
  const spacePath =
    role === "organization" ? "/dashboard/structure" : "/dashboard";
  const ref = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (menu)
      ref.current?.querySelector<HTMLAnchorElement>(".primary-nav a")?.focus();
  }, [menu]);
  useEffect(() => {
    setMenu(false);
    setSports(false);
  }, [location.pathname, location.search]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (ref.current?.querySelector(".primary-nav.is-open"))
          menuButton.current?.focus();
        else if (ref.current?.querySelector(".sports-dropdown"))
          ref.current
            .querySelector<HTMLButtonElement>(".sports-nav>button")
            ?.focus();
        setMenu(false);
        setSports(false);
      }
    };
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setMenu(false);
        setSports(false);
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      <header className="premium-header" ref={ref}>
        <div className="nav-inner">
          <Brand />
          <nav
            className={`primary-nav ${menu ? "is-open" : ""}`}
            aria-label="Navigation principale"
            id="primary-navigation"
          >
            {loggedIn && (
              <NavLink to={spacePath} className="nav-profile">
                <Icon name="user" size={16} />
                Mon profil
              </NavLink>
            )}
            <NavLink to="/" end>
              Accueil
            </NavLink>
            <NavLink to="/talents">Talents</NavLink>
            <NavLink to="/opportunites">Opportunités</NavLink>
            {loggedIn && (
              <NavLink to="/messages" className="nav-messages">
                Messages
                {unread > 0 && <b className="unread-badge" aria-label={`${unread} non lu(s)`}>{unread}</b>}
              </NavLink>
            )}
            {/* Menu complet pour tous ; seuls Connexion / Créer mon profil
                sont réservés aux visiteurs. */}
            <>
                <div className="sports-nav">
                  <button
                    className={sports ? "active" : ""}
                    aria-expanded={sports}
                    aria-controls="sports-dropdown"
                    onClick={() => setSports(!sports)}
                  >
                    Sports <Icon name="chevron" size={14} />
                  </button>
                  {sports && (
                    <div className="sports-dropdown" id="sports-dropdown">
                      <p>Tous les terrains. Tous les talents.</p>
                      <div>
                        {SPORTS.map((s) => (
                          <Link
                            key={s.name}
                            to={`/talents?sport=${encodeURIComponent(s.name)}`}
                          >
                            <span>{s.code}</span>
                            {s.name === "Lutte" ? "Lutte sénégalaise" : s.name}
                            <Icon size={14} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <NavLink to="/actualites">Actualité sport</NavLink>
                <NavLink to="/marketplace">Marketplace</NavLink>
                <div className="mobile-nav-actions">
                  <Link to="/structures">Clubs & Académies</Link>
                  <Link to="/evenements">Agenda sportif</Link>
                  {!loggedIn && (
                    <>
                      <Link to="/connexion">Connexion</Link>
                      <Link className="btn btn-green" to="/inscription">
                        Créer mon profil <Icon size={18} />
                      </Link>
                    </>
                  )}
                </div>
            </>
          </nav>
          <div className="nav-actions">
            {role === "admin" && <Link className="nav-login" to="/admin/statistiques">Statistiques</Link>}
            <Link
              className="nav-search"
              to="/talents?focus=search"
              aria-label="Rechercher des talents"
            >
              <Icon name="search" />
            </Link>
            {/* Menu replié (mobile) : accès direct à l'actualité sport. */}
            <Link className="nav-news" to="/actualites" aria-label="Actualité sport">
              <Icon name="news" />
            </Link>
            {loggedIn ? (
              // Mobile uniquement (icône) : sur ordinateur, « Mon profil » est
              // le premier lien du menu.
              <Link
                className="btn btn-green nav-account"
                to={spacePath}
                aria-label="Mon profil"
              >
                <Icon name="user" size={18} />
                <span>Mon profil</span>
              </Link>
            ) : (
              <>
                <Link className="nav-login" to="/connexion">
                  Connexion
                </Link>
                <Link className="btn btn-green nav-create" to="/inscription">
                  Créer mon profil <Icon size={18} />
                </Link>
              </>
            )}
            <button
              className="mobile-menu-toggle"
              ref={menuButton}
              aria-expanded={menu}
              aria-controls="primary-navigation"
              aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setMenu(!menu)}
            >
              <Icon name={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="premium-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand />
            <p>
              Le talent mérite d’être vu.
              <br />
              Du Sénégal à tous les terrains.
            </p>
          </div>
          <div>
            <h3>Explorer</h3>
            <Link to="/">Accueil</Link>
            <Link to="/videos">Les vidéos</Link>
            <Link to="/talents">Les talents</Link>
            <Link to="/opportunites">Les opportunités</Link>
            <Link to="/structures">Clubs & Académies</Link>
            <Link to="/evenements">Agenda sportif</Link>
            <Link to="/marketplace">Sport Market</Link>
          </div>
          <div>
            <h3>Le collectif</h3>
            <Link to="/actualites">Actualité sport</Link>
            <Link to="/inscription?role=professional">Recruteurs & Agents</Link>
            <Link to="/partenaires">Devenir partenaire</Link>
          </div>
          <div>
            <h3>À toi de jouer</h3>
            <Link to="/inscription">Créer mon profil</Link>
            <Link to="/connexion">Connexion</Link>
            <Link to="/confiance">Confiance & protection</Link>
            <Link to="/confidentialite">Confidentialité</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Teranga Talents</span>
          <span>LE SPORT AFRICAIN SE CONNECTE ICI.</span>
          <a href="https://afdal-group.com" className="footer-credit">Conçu par AFDAL GROUP</a>
        </div>
      </div>
    </footer>
  );
}

// Barre d'onglets fixe en bas de l'écran (mobile uniquement, voir premium.css).
export function MobileTabBar() {
  const { loggedIn } = useAuth();
  const unread = useUnreadCount();
  const { pathname } = useLocation();
  const tabs: [string, string, string, boolean, number?][] = [
    ["/", "Accueil", "home", pathname === "/"],
    ["/videos", "Vidéos", "video", pathname === "/videos"],
    ["/talents", "Talents", "people", pathname.startsWith("/talent")],
    // Connecté : Messages et Market (l'espace perso reste en haut, bouton profil).
    loggedIn
      ? ["/messages", "Messages", "mail", pathname === "/messages", unread]
      : ["/marketplace", "Market", "bag", pathname.startsWith("/marketplace")],
    loggedIn
      ? ["/marketplace", "Market", "bag", pathname.startsWith("/marketplace")]
      : ["/connexion", "Connexion", "user", pathname === "/connexion"],
  ];
  return (
    <nav className="mobile-tabbar" aria-label="Navigation rapide">
      {tabs.map(([to, label, icon, active, badge]) => (
        <Link key={label} to={to} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
          <Icon name={icon} size={22} />
          {!!badge && <b className="unread-badge" aria-label={`${badge} non lu(s)`}>{badge}</b>}
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
