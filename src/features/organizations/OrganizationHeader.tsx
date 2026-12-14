import React from 'react';
import { Organization } from '../../types/organization';

interface OrganizationHeaderProps {
  organization: Organization;
  onScrollToOpportunities?: () => void;
  onContactClick?: () => void;
}

export const OrganizationHeader: React.FC<OrganizationHeaderProps> = ({
  organization,
  onScrollToOpportunities,
  onContactClick,
}) => {
  return (
    <div className="relative overflow-hidden border-b border-[#004020]" style={{ background: '#004020' }}>
      {/* Background Cover Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img
          src={organization.coverImage}
          alt={organization.nom}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Logo + Identity */}
          <div className="flex items-start sm:items-center gap-6 flex-1">
            <div
              className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 bg-[#071A11] border-2 border-[#59C749] shadow-2xl p-1 overflow-hidden"
            >
              <img
                src={organization.logo}
                alt={organization.nom}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap mb-2">
                <span
                  className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-white/10 text-white/80"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {organization.type}
                </span>

                {/* Strictly conditional verified badge */}
                {organization.verified && (
                  <span
                    className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-[#59C749]/20 text-[#59C749] border border-[#59C749]/40 flex items-center gap-1"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    <span>✓</span>
                    <span>Structure vérifiée</span>
                  </span>
                )}

                <span
                  className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-white/5 text-white/40"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {organization.sport}
                </span>
              </div>

              <h1
                className="text-white uppercase font-black tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 4.5vw, 54px)',
                  lineHeight: 1,
                }}
              >
                {organization.nom}
              </h1>

              <div
                className="text-white/50 text-xs sm:text-sm mt-3 flex items-center gap-2 flex-wrap"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span>📍 {organization.ville} · {organization.region}</span>
                <span>·</span>
                <span>Fondée en {organization.anneeCreation}</span>
                <span>·</span>
                <span>Catégories : {organization.categoriesAge}</span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onScrollToOpportunities && (
              <button
                onClick={onScrollToOpportunities}
                className="flex-1 sm:flex-none px-6 py-3.5 text-xs font-bold uppercase tracking-widest bg-[#59C749] hover:bg-[#4eb53f] text-white cursor-pointer transition-all shadow-lg"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Voir les opportunités
              </button>
            )}

            {onContactClick && (
              <button
                onClick={onContactClick}
                className="flex-1 sm:flex-none px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white/80 hover:text-white border border-white/20 hover:border-white/50 bg-[#071A11] cursor-pointer transition-all"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Contacter
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
