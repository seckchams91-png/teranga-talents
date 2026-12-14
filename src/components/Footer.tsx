import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { BORDER_SUBTLE } from '../utils/mediaGenerators';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const footerSections = [
    {
      title: 'Plateforme',
      links: [
        ['/talents', 'Talents'],
        ['/opportunites', 'Opportunités'],
        ['/structures', 'Académies & Clubs'],
        ['/feed', 'Écosystème'],
      ] as const,
    },
    {
      title: 'Pour les sportifs',
      links: [
        ['/inscription', 'Créer mon profil'],
        [null, 'Publier une vidéo'],
        ['/dashboard', 'Mon espace'],
      ] as const,
    },
    {
      title: 'Professionnels',
      links: [
        ['/inscription', 'Compte professionnel'],
        [null, 'Publier une opportunité'],
        ['/talents', 'Rechercher un talent'],
      ] as const,
    },
    {
      title: 'Informations',
      links: [
        [null, 'À propos'],
        [null, 'Comment ça marche'],
        [null, 'Sécurité'],
        [null, 'Contact'],
      ] as const,
    },
    {
      title: 'Légal',
      links: [
        [null, "Conditions d'utilisation"],
        [null, 'Confidentialité'],
        [null, 'Protection des mineurs'],
        [null, 'Signalement'],
      ] as const,
    },
  ];

  return (
    <footer style={{ background: '#003318', borderTop: `1px solid ${BORDER_SUBTLE}` }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-6 gap-10 mb-14">
          <div className="md:col-span-1">
            <Logo onClick={() => navigate('/')} />
            <p
              className="text-white/25 text-xs leading-relaxed mt-4 max-w-xs"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              La vitrine numérique des jeunes sportifs sénégalais.
            </p>
            <div className="flex gap-3 mt-6">
              {['ig', 'tw', 'yt', 'tk'].map((item) => (
                <div
                  key={item}
                  className="w-8 h-8 flex items-center justify-center cursor-pointer hover:border-white/40 transition-colors"
                  style={{ border: `1px solid ${BORDER_SUBTLE}` }}
                >
                  <span className="text-white/20 text-[9px] font-bold uppercase">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <div
                className="text-[10px] font-bold uppercase tracking-widest text-white/35 mb-4"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {section.title}
              </div>
              <ul className="space-y-2.5">
                {section.links.map(([path, label]) => (
                  <li key={label}>
                    {path ? (
                      <button
                        type="button"
                        onClick={() => navigate(path)}
                        className="text-xs text-white/45 hover:text-white transition-colors cursor-pointer text-left"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {label}
                      </button>
                    ) : (
                      <span
                        className="text-xs text-white/25 cursor-default"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/25 text-xs"
          style={{ borderTop: `1px solid ${BORDER_SUBTLE}`, fontFamily: 'var(--font-body)' }}
        >
          <div>© {new Date().getFullYear()} TERANGA TALENTS. Tous droits réservés.</div>
          <a className="underline underline-offset-2" href="https://afdal-group.com">Conçu par AFDAL GROUP</a>
          <div className="flex gap-6">
            <span className="hover:text-white/50 cursor-pointer">Confidentialité</span>
            <span className="hover:text-white/50 cursor-pointer">Conditions</span>
            <span className="hover:text-white/50 cursor-pointer">Protection des mineurs</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
