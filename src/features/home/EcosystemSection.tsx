import React, { useEffect } from 'react';
import { SectionHeader } from '../../components/SectionHeader';
import { initRevealObserver } from '../../utils/helpers';
import {
  COLOR_DARK_1,
  COLOR_SURFACE_1,
  COLOR_ACCENT,
  createOpportunityThumbSvg,
} from '../../utils/mediaGenerators';

export const EcosystemSection: React.FC = () => {
  useEffect(() => {
    return initRevealObserver();
  }, []);

  const items = [
    {
      titre: 'Académies & Centres',
      desc: 'Centres de formation et académies de haut niveau au Sénégal.',
      thumb: createOpportunityThumbSvg(COLOR_ACCENT, 'ACADÉMIES'),
    },
    {
      titre: 'Clubs',
      desc: 'Clubs professionnels, semi-pros et associatifs en recherche de talents.',
      thumb: createOpportunityThumbSvg('#1a4fa8', 'CLUBS'),
    },
    {
      titre: 'Coachs & Préparateurs',
      desc: 'Techniciens et préparateurs physiques certifiés.',
      thumb: createOpportunityThumbSvg('#7c1a1a', 'COACHS'),
    },
    {
      titre: 'Agents & Recruteurs',
      desc: 'Agents licenciés et scouts à la recherche de la prochaine étoile.',
      thumb: createOpportunityThumbSvg('#6a3a00', 'AGENTS'),
    },
    {
      titre: 'Complexes Sportifs',
      desc: 'Infrastructures sportives et terrains disponibles partout au pays.',
      thumb: createOpportunityThumbSvg('#1a5c5c', 'COMPLEXES'),
    },
    {
      titre: 'Tournois & Événements',
      desc: 'Navétanes, compétitions régionales et événements sportifs.',
      thumb: createOpportunityThumbSvg('#5c1a5c', 'TOURNOIS'),
    },
  ];

  return (
    <section className="py-24" style={{ background: COLOR_DARK_1 }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="L'écosystème"
          title="TOUT L'ÉCOSYSTÈME SPORTIF"
          titleAccent="AU MÊME ENDROIT."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, idx) => (
            <div
              key={item.titre}
              className={`reveal reveal-delay-${Math.min(idx + 1, 5)} group cursor-pointer relative overflow-hidden`}
              style={{ height: 200, background: COLOR_SURFACE_1 }}
            >
              <img
                src={item.thumb}
                alt={item.titre}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-all duration-300"
                style={{ background: 'rgba(0,0,0,0.55)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(89,199,73,0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(0,0,0,0.55)';
                }}
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3
                  className="text-white uppercase mb-1"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}
                >
                  {item.titre}
                </h3>
                <p
                  className="text-white/45 text-xs leading-relaxed mb-3"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.desc}
                </p>
                <div
                  className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <span>Explorer</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
