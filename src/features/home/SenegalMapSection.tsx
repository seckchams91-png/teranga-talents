import React, { useState, useEffect } from 'react';
import { SectionHeader } from '../../components/SectionHeader';
import { SENEGAL_REGIONS } from '../../data/regions';
import { RegionData } from '../../types/common';
import { initRevealObserver } from '../../utils/helpers';
import {
  COLOR_PRIMARY,
  COLOR_ACCENT,
  COLOR_WHITE,
  COLOR_YELLOW,
} from '../../utils/mediaGenerators';

export const SenegalMapSection: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    return initRevealObserver();
  }, []);

  return (
    <section className="py-24" style={{ background: COLOR_PRIMARY }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader
              label="Géographie"
              title="DES TALENTS PARTOUT"
              titleAccent="AU SÉNÉGAL."
              subtitle="Le talent ne vient pas d'une seule ville. Donnons de la visibilité à toutes les régions."
            />
            <p
              className="text-white/25 text-xs mt-4"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              * Données de démonstration — les chiffres seront mis à jour avec les vraies inscriptions.
            </p>
          </div>

          <div className="relative reveal reveal-delay-2">
            <div className="relative mx-auto" style={{ maxWidth: 380, height: 280 }}>
              <svg
                viewBox="0 0 370 268"
                className="w-full h-full"
                style={{ filter: 'drop-shadow(0 0 40px rgba(89,199,73,0.08))' }}
              >
                {/* Senegal Outline */}
                <path
                  d="M 115,10 L 140,8 L 190,12 L 250,22 L 290,40 L 320,70 L 335,110 L 330,150 L 315,185 L 295,220 L 270,245 L 230,255 L 190,252 L 160,248 L 130,242 L 98,235 L 72,225 L 60,205 L 55,185 L 70,175 L 90,178 L 112,182 L 128,178 L 135,170 L 128,162 L 108,158 L 88,160 L 72,162 L 58,155 L 48,140 L 50,120 L 58,105 L 55,85 L 65,65 L 80,45 L 98,25 Z"
                  fill="rgba(89,199,73,0.07)"
                  stroke="rgba(89,199,73,0.25)"
                  strokeWidth="1"
                />
                {/* Gambia enclave */}
                <path
                  d="M 88,178 L 88,185 L 100,190 L 120,192 L 145,190 L 165,192 L 185,190 L 200,185 L 200,178 L 185,180 L 165,182 L 145,182 L 120,182 L 100,180 Z"
                  fill="#004d25"
                  stroke="rgba(89,199,73,0.15)"
                  strokeWidth="0.5"
                />

                {/* Regions circles */}
                {SENEGAL_REGIONS.map((region) => {
                  const isHovered = selectedRegion?.name === region.name;
                  return (
                    <g key={region.name}>
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={isHovered ? 7 : 5}
                        fill={isHovered ? COLOR_WHITE : COLOR_ACCENT}
                        opacity={isHovered ? 1 : 0.7}
                        className="cursor-pointer transition-all duration-200"
                        onMouseEnter={(e) => {
                          const circle = e.currentTarget;
                          setSelectedRegion(region);
                          setTooltipPos({
                            x: parseFloat(circle.getAttribute('cx') || '0'),
                            y: parseFloat(circle.getAttribute('cy') || '0'),
                          });
                        }}
                        onMouseLeave={() => setSelectedRegion(null)}
                      />
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={isHovered ? 14 : 10}
                        fill="none"
                        stroke={isHovered ? COLOR_WHITE : COLOR_ACCENT}
                        strokeWidth="0.5"
                        opacity={isHovered ? 0.4 : 0.15}
                        className="pointer-events-none"
                      />
                    </g>
                  );
                })}

                {/* Tooltip */}
                {selectedRegion && (
                  <g
                    transform={`translate(${Math.max(10, Math.min(tooltipPos.x - 50, 240))}, ${Math.max(
                      10,
                      tooltipPos.y - 60
                    )})`}
                    className="pointer-events-none"
                  >
                    <rect
                      x={0}
                      y={0}
                      width={120}
                      height={50}
                      rx={3}
                      fill="#071A11"
                      stroke={COLOR_YELLOW}
                      strokeWidth="0.5"
                      opacity="0.95"
                    />
                    <text
                      x={10}
                      y={18}
                      fontFamily="Arial"
                      fontSize="9"
                      fontWeight="bold"
                      fill="white"
                    >
                      {selectedRegion.name}
                    </text>
                    <text
                      x={10}
                      y={32}
                      fontFamily="Arial"
                      fontSize="8"
                      fill="rgba(255,255,255,0.45)"
                    >
                      {selectedRegion.talents} talents inscrits*
                    </text>
                    <text
                      x={10}
                      y={44}
                      fontFamily="Arial"
                      fontSize="7"
                      fill={COLOR_YELLOW}
                    >
                      Données de démo
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
