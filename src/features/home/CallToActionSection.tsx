import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../../components/Button';
import { initRevealObserver } from '../../utils/helpers';
import { COLOR_DEEP_DARK, COLOR_WHITE } from '../../utils/mediaGenerators';

export const CallToActionSection: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    return initRevealObserver();
  }, []);

  return (
    <section
      className="relative py-40 overflow-hidden text-center"
      style={{ background: COLOR_DEEP_DARK }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(89,199,73,0.1) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(89,199,73,0.3), transparent)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(89,199,73,0.2), transparent)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div className="reveal">
          <p
            className="text-white/30 text-sm uppercase tracking-widest mb-10"
            style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.2em' }}
          >
            Manifeste
          </p>
          <h2
            className="text-white uppercase mb-8"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px,5.5vw,72px)',
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            QUELQUE PART AU SÉNÉGAL,
            <br />
            UN TALENT ATTEND PEUT-ÊTRE
            <br />
            <span style={{ color: COLOR_WHITE }}>SIMPLEMENT D'ÊTRE VU.</span>
          </h2>
        </div>

        <div className="reveal reveal-delay-2 mt-12 mb-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-px h-6" style={{ background: 'rgba(255,255,255,0.2)' }} />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.2em',
              }}
              className="text-white/60 uppercase"
            >
              TERANGA TALENTS
            </span>
            <div className="w-px h-6" style={{ background: 'rgba(255,255,255,0.2)' }} />
          </div>
          <p
            className="text-white/30 text-sm italic"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            « Ton talent mérite d'être vu. »
          </p>
        </div>

        <div className="reveal reveal-delay-3 mt-10">
          <PrimaryButton onClick={() => navigate('/inscription')}>
            Créer mon profil
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
};
