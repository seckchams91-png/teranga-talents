import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton, SecondaryButton } from '../../components/Button';
import { initRevealObserver } from '../../utils/helpers';
import {
  COLOR_DARK_2,
  COLOR_ACCENT,
  COLOR_WHITE,
  BORDER_SUBTLE,
} from '../../utils/mediaGenerators';

export const RecruitersSection: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    return initRevealObserver();
  }, []);

  return (
    <section className="py-32 relative overflow-hidden" style={{ background: COLOR_DARK_2 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 80% 50%, rgba(89,199,73,0.08) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-0 right-0 bottom-0 w-px"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(89,199,73,0.3), transparent)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px" style={{ background: COLOR_ACCENT }} />
            <span
              className="text-[10px] font-semibold tracking-widest uppercase text-white/40"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Professionnels
            </span>
          </div>

          <h2
            className="text-white uppercase mb-8"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px,5vw,68px)',
              fontWeight: 800,
              lineHeight: 0.95,
            }}
          >
            VOUS CHERCHEZ
            <br />
            <span style={{ color: COLOR_WHITE }}>LE PROCHAIN</span>
            <br />
            TALENT ?
          </h2>

          <p
            className="text-white/40 text-base leading-relaxed mb-10"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300, maxWidth: 440 }}
          >
            Clubs, académies, recruteurs et professionnels du sport : découvrez des profils, analysez leurs performances et identifiez les talents correspondant à vos besoins.
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <PrimaryButton onClick={() => navigate('/inscription')}>
              Créer un compte professionnel
            </PrimaryButton>
            <SecondaryButton onClick={() => navigate('/talents')}>
              Découvrir les talents
            </SecondaryButton>
          </div>

          <div className="flex flex-wrap gap-3">
            {['Clubs', 'Académies', 'Scouts', 'Coachs', 'Agents'].map((label) => (
              <span
                key={label}
                className="text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5"
                style={{
                  border: `1px solid ${BORDER_SUBTLE}`,
                  color: 'rgba(255,255,255,0.3)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
