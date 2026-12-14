import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';
import { COLOR_ACCENT } from '../utils/mediaGenerators';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { loggedIn, role } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: Array<{ path: string | null; label: string }> = [
    { path: '/', label: 'Accueil' },
    { path: '/talents', label: 'Talents' },
    { path: '/opportunites', label: 'Opportunités' },
    { path: '/structures', label: 'Académies & Clubs' },
    { path: '/feed', label: 'Écosystème' },
  ];

  const isCurrent = (path: string | null): boolean => {
    if (!path) return false;
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        height: scrolled ? 56 : 72,
        background: scrolled ? 'rgba(0,32,16,0.97)' : 'rgba(0,40,20,0.82)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.1)'
          : '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Logo onClick={() => navigate('/')} />

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => item.path && navigate(item.path)}
              className={`text-xs font-medium tracking-widest uppercase cursor-pointer transition-colors ${
                isCurrent(item.path) ? 'text-white' : 'text-white/40 hover:text-white/80'
              }`}
              style={{
                fontFamily: 'var(--font-body)',
                paddingBottom: 2,
                borderBottom: isCurrent(item.path)
                  ? `2px solid ${COLOR_ACCENT}`
                  : '2px solid transparent',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/talents')}
            className="text-white/40 hover:text-white cursor-pointer transition-colors p-2"
            title="Rechercher"
            aria-label="Rechercher"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>

          {loggedIn ? (
            <button
              type="button"
              onClick={() =>
                navigate(role === 'organization' ? '/dashboard/structure' : '/dashboard')
              }
              className="text-xs font-semibold text-white/60 hover:text-white cursor-pointer transition-colors uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {role === 'organization' ? 'Espace Club' : 'Mon espace'}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigate('/connexion')}
                className="text-xs font-semibold text-white/50 hover:text-white cursor-pointer transition-colors uppercase tracking-widest"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Connexion
              </button>
              <button
                type="button"
                onClick={() => navigate('/inscription')}
                className="px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer transition-all hover:opacity-90"
                style={{
                  background: COLOR_ACCENT,
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Créer mon profil
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="lg:hidden text-white p-2 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {mobileMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className="lg:hidden px-6 py-6 flex flex-col gap-4"
          style={{
            background: 'rgba(0,25,12,0.98)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.path) {
                  navigate(item.path);
                  setMobileMenuOpen(false);
                }
              }}
              className="text-left py-2 text-sm font-semibold uppercase tracking-widest text-white/70 hover:text-white"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            {loggedIn ? (
              <button
                type="button"
                onClick={() => {
                  navigate('/dashboard');
                  setMobileMenuOpen(false);
                }}
                className="text-left text-xs font-bold uppercase tracking-widest text-white"
              >
                Mon espace
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/connexion');
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-xs font-semibold uppercase tracking-widest text-white/60"
                >
                  Connexion
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/inscription');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center text-xs font-bold uppercase tracking-widest"
                  style={{ background: COLOR_ACCENT, color: 'white' }}
                >
                  Créer mon profil
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
