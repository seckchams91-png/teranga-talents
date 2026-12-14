import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '../../components/SectionHeader';
import { FeaturedTalentCard } from './FeaturedTalentCard';
import { INITIAL_TALENTS } from '../../data/talents';
import { initRevealObserver } from '../../utils/helpers';
import { COLOR_PRIMARY } from '../../utils/mediaGenerators';

export const FeaturedTalentsSection: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    return initRevealObserver();
  }, []);

  return (
    <section className="py-24 overflow-hidden" style={{ background: COLOR_PRIMARY }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            label="Sélection"
            title="TALENTS"
            titleAccent="DU MOMENT"
            subtitle="Ils montrent ce qu'ils savent faire. À vous de les découvrir."
          />
          <button
            type="button"
            onClick={() => navigate('/talents')}
            className="hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Voir tous les talents <span className="text-base">→</span>
          </button>
        </div>

        <div
          className="flex gap-6 overflow-x-auto pb-4"
          style={{ scrollbarWidth: 'none' }}
        >
          {INITIAL_TALENTS.map((talent) => (
            <FeaturedTalentCard key={talent.id} talent={talent} />
          ))}
        </div>

        <div className="flex md:hidden justify-center mt-8">
          <button
            type="button"
            onClick={() => navigate('/talents')}
            className="text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer flex items-center gap-2"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Voir tous les talents <span className="text-base">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};
