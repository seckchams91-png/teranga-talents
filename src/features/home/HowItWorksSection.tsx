import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionHeader } from '../../components/SectionHeader';
import { PrimaryButton } from '../../components/Button';
import { initRevealObserver } from '../../utils/helpers';
import {
  COLOR_DARK_2,
  COLOR_ACCENT,
  BORDER_SUBTLE,
  BORDER_YELLOW_SUBTLE,
} from '../../utils/mediaGenerators';

export const HowItWorksSection: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    return initRevealObserver();
  }, []);

  const steps = [
    {
      n: '01',
      title: 'CRÉE TON PROFIL',
      desc: 'Présente ton parcours, ton sport, ton poste et tes ambitions en quelques minutes.',
    },
    {
      n: '02',
      title: 'MONTRE TES PERFORMANCES',
      desc: 'Publie tes meilleures vidéos de matchs, entraînements ou compétitions.',
    },
    {
      n: '03',
      title: 'FAIS-TOI DÉCOUVRIR',
      desc: 'Ton profil devient accessible aux clubs, académies et professionnels du sport.',
    },
  ];

  return (
    <section className="py-24" style={{ background: COLOR_DARK_2 }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Comment ça marche"
          title="UNE CHANCE PEUT COMMENCER"
          titleAccent="PAR UNE VIDÉO."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={step.n} className={`reveal reveal-delay-${idx + 1} group`}>
              <div
                className="relative p-8 h-full transition-colors"
                style={{
                  border: `1px solid ${BORDER_SUBTLE}`,
                  background: 'rgba(0,0,0,0.12)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = BORDER_YELLOW_SUBTLE;
                  e.currentTarget.style.background = 'rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = BORDER_SUBTLE;
                  e.currentTarget.style.background = 'rgba(0,0,0,0.12)';
                }}
              >
                <div
                  className="mb-8 leading-none font-black select-none"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 80,
                    color: 'rgba(255,255,255,0.04)',
                    letterSpacing: '-0.04em',
                  }}
                >
                  {step.n}
                </div>
                <div
                  className="mb-4 text-xs font-bold uppercase tracking-widest"
                  style={{ color: COLOR_ACCENT, fontFamily: 'var(--font-body)' }}
                >
                  {step.n}
                </div>
                <h3
                  className="text-white uppercase mb-4"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700 }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-white/40 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {step.desc}
                </p>
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5 transition-all group-hover:opacity-100 opacity-0"
                  style={{ background: COLOR_ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <PrimaryButton onClick={() => navigate('/inscription')}>
            Créer mon profil sportif
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
};
