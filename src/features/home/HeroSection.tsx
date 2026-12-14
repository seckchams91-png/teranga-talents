import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../../components/Button';
import { SPORTS_LIST } from '../../data/sports';
import { COLOR_ACCENT } from '../../utils/mediaGenerators';

export const HeroSection: React.FC = () => {
  const [selectedSportIndex, setSelectedSportIndex] = useState<number>(0);
  const navigate = useNavigate();

  return (
    <section
      className="relative flex items-end overflow-hidden bg-white"
      style={{ minHeight: '88vh', background: '#FFFFFF' }}
    >
      {/* Background with subtle modern mesh and soft ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 85% 20%, rgba(89,199,73,0.08) 0%, transparent 60%), radial-gradient(circle at 15% 80%, rgba(0,91,50,0.04) 0%, transparent 50%), #FFFFFF',
          }}
        />
        {/* Subtle geometric architectural lines */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #002D1B 1px, transparent 1px), linear-gradient(to bottom, #002D1B 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Decorative vertical accent line */}
      <div
        className="absolute top-0 left-0 bottom-0 w-1"
        style={{
          background: `linear-gradient(to bottom, transparent, ${COLOR_ACCENT}, transparent)`,
        }}
      />
      <div
        className="absolute hidden md:block"
        style={{
          top: '18%',
          right: '12%',
          width: 1,
          height: '38%',
          background: 'linear-gradient(to bottom, transparent, rgba(0,45,27,0.12), transparent)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pb-24 pt-40 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-0.5 rounded-full" style={{ background: COLOR_ACCENT }} />
            <span
              className="text-[11px] font-bold tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-body)', color: '#004020' }}
            >
              La nouvelle génération du sport sénégalais
            </span>
          </div>

          <h1
            className="uppercase mb-7"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(52px,8.5vw,108px)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
            }}
          >
            <span className="block" style={{ color: '#005B32' }}>
              RÉVÈLE
            </span>
            <span className="block" style={{ color: '#001510' }}>
              TON TALENT.
            </span>
          </h1>

          <p
            className="text-base sm:text-lg leading-relaxed mb-10 max-w-md font-normal"
            style={{ fontFamily: 'var(--font-body)', color: 'rgba(0,35,18,0.85)' }}
          >
            Crée ton profil sportif, publie tes performances et ouvre-toi à de nouvelles opportunités au Sénégal et dans le monde.
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <PrimaryButton
              onClick={() => navigate('/inscription')}
              className="shadow-lg shadow-[#59C749]/20 hover:shadow-xl hover:shadow-[#59C749]/30"
            >
              Créer mon profil sportif
            </PrimaryButton>
            <button
              type="button"
              onClick={() => navigate('/talents')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-bold tracking-wide cursor-pointer transition-all border border-[#002D1B]/25 text-[#002D1B] hover:bg-[#002D1B]/5 hover:border-[#002D1B]/50 active:scale-95"
              style={{
                fontFamily: 'var(--font-body)',
                letterSpacing: '0.04em',
              }}
            >
              Découvrir les talents
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {SPORTS_LIST.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setSelectedSportIndex(index)}
                className="relative flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-all"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: selectedSportIndex === index ? '#001510' : 'rgba(0, 45, 27, 0.45)',
                  borderBottom:
                    selectedSportIndex === index
                      ? `2px solid ${COLOR_ACCENT}`
                      : '2px solid transparent',
                }}
              >
                <span className="uppercase">{item.label}</span>
                {!item.active && (
                  <span
                    className="text-[8px] px-1.5 py-0.5 rounded-sm uppercase font-bold"
                    style={{
                      background: 'rgba(0, 45, 27, 0.08)',
                      color: '#004020',
                      letterSpacing: '0.06em',
                    }}
                  >
                    Bientôt
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute right-8 bottom-10 flex flex-col items-center gap-2 hidden lg:flex">
          <div
            className="w-px h-16"
            style={{
              background: 'linear-gradient(to bottom, transparent, rgba(0, 45, 27, 0.25))',
            }}
          />
          <span
            className="text-[#002D1B]/35 text-[9px] uppercase tracking-widest rotate-90 origin-center mt-6 font-semibold"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
};
