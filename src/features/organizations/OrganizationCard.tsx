import React from 'react';
import { EcosystemActor } from '../../types/ecosystem';
import { useNavigate } from 'react-router-dom';

interface OrganizationCardProps {
  organization: EcosystemActor;
  activeOpportunitiesCount?: number;
  associatedTalentsCount?: number;
}

export const OrganizationCard: React.FC<OrganizationCardProps> = ({
  organization,
  activeOpportunitiesCount,
  associatedTalentsCount,
}) => {
  const navigate = useNavigate();

  return (
    <article
      onClick={() => navigate(`/structure/${organization.slug}`)}
      className="p-5 bg-[#071A11] border border-[#004020] hover:border-[#59C749]/60 transition-all cursor-pointer flex flex-col justify-between group shadow-lg relative"
    >
      <div>
        {/* Top bar with demo tag if applicable */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 bg-[#004020] border border-[#59C749] p-0.5 flex-shrink-0 overflow-hidden">
              <img
                src={organization.logo}
                alt={organization.nom}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3
                className="text-white font-bold text-base leading-tight group-hover:text-[#59C749] transition-colors uppercase truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {organization.nom}
              </h3>
              <div
                className="text-white/40 text-xs mt-0.5 truncate"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {organization.ville} · Région de {organization.region}
              </div>
            </div>
          </div>

          {organization.verified && (
            <span
              className="text-[9px] px-2 py-0.5 font-bold uppercase bg-[#59C749]/15 text-[#59C749] border border-[#59C749]/40 flex-shrink-0"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              ✓ Vérifiée
            </span>
          )}
        </div>

        {/* Tags row: Type & Sport */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span
            className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-white/5 text-white/70"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {organization.type}
          </span>
          <span
            className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#59C749]/15 text-[#59C749]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {organization.sport}
          </span>
          {organization.demo && (
            <span
              className="text-[8px] font-semibold uppercase tracking-wider px-1.5 py-0.5 bg-white/[0.03] text-white/30 border border-white/5"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Données de démonstration
            </span>
          )}
        </div>

        {/* Short description */}
        <p
          className="text-white/50 text-xs line-clamp-2 mb-4 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {organization.description}
        </p>

        {/* Metrics row: active opportunities & talents */}
        <div className="flex flex-wrap items-center gap-2 mb-4 text-[11px]" style={{ fontFamily: 'var(--font-body)' }}>
          {typeof activeOpportunitiesCount === 'number' && activeOpportunitiesCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#59C749]/20 text-[#59C749] font-semibold border border-[#59C749]/30">
              <span>⚡</span> {activeOpportunitiesCount} opportunité{activeOpportunitiesCount > 1 ? 's' : ''}
            </span>
          )}
          {typeof associatedTalentsCount === 'number' && associatedTalentsCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white/5 text-white/60 font-medium">
              <span>👤</span> {associatedTalentsCount} talent{associatedTalentsCount > 1 ? 's' : ''} associé{associatedTalentsCount > 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div
        className="pt-3 border-t border-white/5 flex items-center justify-between text-xs"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        <span className="text-white/30 text-[10px]">
          {organization.categoriesAge ? `Tranche : ${organization.categoriesAge}` : `Créée en ${organization.anneeCreation}`}
        </span>
        <span
          className="text-[#59C749] font-semibold text-xs inline-flex items-center gap-1 group-hover:gap-2 transition-all"
        >
          Voir la structure <span>→</span>
        </span>
      </div>
    </article>
  );
};
