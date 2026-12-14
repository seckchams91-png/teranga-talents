import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COLOR_ACCENT, BORDER_SUBTLE } from '../utils/mediaGenerators';

export const MobileNav: React.FC = () => {
  const { loggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!loggedIn) return null;

  const items = [
    {
      path: '/',
      label: 'Accueil',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      path: '/talents',
      label: 'Découvrir',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      ),
    },
    {
      path: '/feed',
      label: 'Feed',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      ),
    },
    {
      path: '/dashboard',
      label: 'Profil',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden flex items-center"
      style={{
        background: 'rgba(20,20,20,0.98)',
        backdropFilter: 'blur(12px)',
        borderTop: `1px solid ${BORDER_SUBTLE}`,
        height: 60,
      }}
    >
      {items.map((item) => {
        const isActive =
          item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path);

        return (
          <button
            key={item.label}
            type="button"
            onClick={() => navigate(item.path)}
            className="flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
            style={{
              color: isActive ? COLOR_ACCENT : 'rgba(255,255,255,0.3)',
            }}
          >
            {item.icon}
            <span
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
