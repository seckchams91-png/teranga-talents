import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '../../components/SectionHeader';
import { initRevealObserver } from '../../utils/helpers';
import {
  COLOR_DARK_1,
  COLOR_SURFACE_1,
  COLOR_ACCENT,
  BORDER_SUBTLE,
} from '../../utils/mediaGenerators';

export const OpportunitiesPreviewSection: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    return initRevealObserver();
  }, []);

  const items = [
    {
      type: 'DÉTECTION',
      sport: 'Football',
      titre: 'Détection U17',
      org: 'Académie Dakar Performance',
      lieu: 'Dakar',
      date: '12 oct. 2026',
      age: '15–17 ans',
      couleur: COLOR_ACCENT,
    },
    {
      type: 'TOURNOI',
      sport: 'Basketball',
      titre: 'Tournoi Espoirs U18',
      org: 'Fédération Basketball SN',
      lieu: 'Thiès',
      date: '20 nov. 2026',
      age: '16–18 ans',
      couleur: '#1a4fa8',
    },
    {
      type: 'STAGE',
      sport: 'Football',
      titre: 'Stage intensif gardiens',
      org: 'Institut Sportif de Dakar',
      lieu: 'Dakar',
      date: '5 déc. 2026',
      age: '15–22 ans',
      couleur: '#7c1a1a',
    },
    {
      type: 'PROGRAMME',
      sport: 'Athlétisme',
      titre: 'Sélection jeunes espoirs',
      org: 'ANAMO Sénégal',
      lieu: 'Saint-Louis',
      date: 'Inscriptions ouvertes',
      age: '14–19 ans',
      couleur: '#b8900a',
    },
  ];

  return (
    <section className="py-24" style={{ background: COLOR_DARK_1 }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            label="Agenda"
            title="OPPORTUNITÉS"
            titleAccent="À SAISIR"
            subtitle="Détections, tournois, stages et programmes sportifs."
          />
          <button
            type="button"
            onClick={() => navigate('/opportunites')}
            className="hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Voir toutes les opportunités <span className="text-base">→</span>
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, idx) => (
            <div
              key={item.titre}
              className={`reveal reveal-delay-${idx + 1} group cursor-pointer`}
              onClick={() => navigate('/opportunites')}
            >
              <div
                className="p-6 h-full flex flex-col transition-all duration-300"
                style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${item.couleur}60`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = BORDER_SUBTLE;
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-[9px] font-bold uppercase tracking-widest px-2 py-1"
                    style={{
                      background: `${item.couleur}22`,
                      color: item.couleur,
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {item.type}
                  </span>
                  <span
                    className="text-[10px] text-white/30 font-medium"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {item.sport}
                  </span>
                </div>

                <h3
                  className="text-white font-bold uppercase text-base mb-2 group-hover:text-teranga-light transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.titre}
                </h3>

                <p
                  className="text-white/40 text-xs mb-4"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.org}
                </p>

                <div
                  className="mt-auto pt-4 flex items-center justify-between text-[11px] text-white/30"
                  style={{
                    borderTop: `1px solid ${BORDER_SUBTLE}`,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <span>{item.lieu}</span>
                  <span className="text-white/50">{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
