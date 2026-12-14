import React from 'react';
import { Organization } from '../../types/organization';
import { Opportunity } from '../../types/opportunity';
import { Talent } from '../../types/talent';
import { OpportunityCard } from '../opportunities/OpportunityCard';
import { TalentCard } from '../talents/TalentCard';
import { generateSlug } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';

interface OrganizationProfileProps {
  organization: Organization;
  opportunities: Opportunity[];
  talents: Talent[];
  onOpportunitySave?: (id: number) => void;
  savedOpportunityIds?: number[];
}

export const OrganizationProfile: React.FC<OrganizationProfileProps> = ({
  organization,
  opportunities,
  talents,
  onOpportunitySave,
  savedOpportunityIds = [],
}) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-16 pb-20">
      {/* 1. SECTION À PROPOS */}
      <section id="a-propos" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-6 h-px bg-[#59C749]" />
          <span
            className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Présentation & Projet
          </span>
        </div>

        <h2
          className="text-white uppercase text-2xl lg:text-3xl font-black mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          À PROPOS DE LA STRUCTURE
        </h2>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 bg-[#071A11] border border-[#004020]">
              <h3 className="text-white font-bold text-sm uppercase mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                Notre Philosophie
              </h3>
              <p className="text-white/70 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                {organization.description}
              </p>
            </div>

            <div className="p-6 bg-[#071A11] border border-[#004020]">
              <h3 className="text-white font-bold text-sm uppercase mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                Mission & Ambition
              </h3>
              <p className="text-white/70 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                {organization.mission}
              </p>
            </div>

            {organization.historique && (
              <div className="p-6 bg-[#071A11] border border-[#004020]">
                <h3 className="text-white font-bold text-sm uppercase mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  Historique
                </h3>
                <p className="text-white/70 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  {organization.historique}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 bg-[#071A11] border border-[#004020] space-y-4">
              <h4 className="text-white font-bold text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
                Fiche d'identité
              </h4>
              <div className="space-y-3 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                <div>
                  <span className="text-white/30 block text-[9px] uppercase tracking-wider">Discipline(s)</span>
                  <span className="text-white font-semibold">{organization.disciplines.join(', ')}</span>
                </div>
                <div>
                  <span className="text-white/30 block text-[9px] uppercase tracking-wider">Tranche d'âge accueillie</span>
                  <span className="text-white font-semibold">{organization.categoriesAge}</span>
                </div>
                <div>
                  <span className="text-white/30 block text-[9px] uppercase tracking-wider">Localisation</span>
                  <span className="text-white font-semibold">{organization.ville}, Région de {organization.region}</span>
                </div>
                <div>
                  <span className="text-white/30 block text-[9px] uppercase tracking-wider">Statut juridique / Type</span>
                  <span className="text-white font-semibold">{organization.type}</span>
                </div>
              </div>
            </div>

            {/* Performance Indicators */}
            {organization.statsRecrutement && (
              <div className="p-6 bg-[#004020] border border-[#59C749]/40 space-y-3">
                <h4 className="text-white font-bold text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
                  Indicateurs TERANGA TALENTS
                </h4>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-3 bg-[#071A11]/60">
                    <div className="text-xl font-extrabold text-[#59C749]" style={{ fontFamily: 'var(--font-display)' }}>
                      {organization.statsRecrutement.talentsPlaces}
                    </div>
                    <div className="text-[9px] text-white/40 uppercase">Talents propulsés</div>
                  </div>
                  <div className="p-3 bg-[#071A11]/60">
                    <div className="text-xl font-extrabold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                      {organization.statsRecrutement.tauxReponse}
                    </div>
                    <div className="text-[9px] text-white/40 uppercase">Taux de réponse</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. SECTION ÉQUIPES & CATÉGORIES */}
      <section id="equipes" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-6 h-px bg-[#59C749]" />
          <span
            className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Filière de formation
          </span>
        </div>

        <h2
          className="text-white uppercase text-2xl lg:text-3xl font-black mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          ÉQUIPES & CATÉGORIES SPORTIVES
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {organization.equipes.map((equipe) => (
            <div
              key={equipe.id}
              className="p-5 bg-[#071A11] border border-[#004020] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span
                  className="px-3 py-1 bg-[#59C749]/20 text-[#59C749] font-black text-sm uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {equipe.categorie}
                </span>
                <span className="text-white/30 text-xs font-medium" style={{ fontFamily: 'var(--font-body)' }}>
                  {equipe.effectif} joueurs
                </span>
              </div>

              <div className="space-y-1.5 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                <div className="text-white font-semibold">{equipe.competition}</div>
                <div className="text-white/40">Niveau : {equipe.niveau}</div>
                <div className="text-white/40">Entraîneur : {equipe.entraineur}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECTION INFRASTRUCTURES */}
      <section id="infrastructures" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-6 h-px bg-[#59C749]" />
          <span
            className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Installations & Cadre de travail
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2
            className="text-white uppercase text-2xl lg:text-3xl font-black"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            INFRASTRUCTURES DÉDIÉES
          </h2>
          <span className="px-3 py-1 bg-white/5 border border-white/10 text-white/50 text-[10px] uppercase font-bold tracking-wider">
            Données de démonstration
          </span>
        </div>

        <div className="mb-8 p-3 bg-white/[0.02] border border-white/5 flex items-center gap-2 text-white/40 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
          <span className="text-[#59C749] font-bold">ℹ</span>
          <span>Données de démonstration — Les équipements listés sont présentés à titre indicatif pour ce profil de démonstration.</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {organization.infrastructures.map((fac) => (
            <div
              key={fac.id}
              className="bg-[#071A11] border border-[#004020] overflow-hidden flex flex-col"
            >
              {fac.photo && (
                <div className="relative h-44 bg-black/40 overflow-hidden">
                  <img
                    src={fac.photo}
                    alt={fac.nom}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 text-[9px] font-bold text-white uppercase tracking-wider">
                    {fac.type}
                  </div>
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3
                    className="text-white font-bold text-sm mb-1 leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {fac.nom}
                  </h3>
                  <p className="text-white/40 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                    {fac.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-2 border-t border-white/5">
                  {fac.caracteristiques.map((c, i) => (
                    <span
                      key={i}
                      className="text-[9px] px-2 py-0.5 bg-white/5 text-white/50"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      ✓ {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SECTION OPPORTUNITÉS PUBLIÉES */}
      <section id="opportunites" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-6 h-px bg-[#59C749]" />
          <span
            className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Détections & Recrutements
          </span>
        </div>

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <h2
            className="text-white uppercase text-2xl lg:text-3xl font-black"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OPPORTUNITÉS DE LA STRUCTURE
          </h2>

          <button
            onClick={() => navigate('/opportunites')}
            className="text-xs font-semibold uppercase tracking-widest text-[#59C749] hover:text-white transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Toutes les opportunités de la plateforme →
          </button>
        </div>

        {opportunities.length === 0 ? (
          <div className="p-12 text-center bg-[#071A11] border border-[#004020]">
            <p className="text-white/30 text-xs">
              Aucune opportunité ouverte actuellement pour cette structure.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp) => (
              <OpportunityCard
                key={opp.id}
                opp={opp}
                onClick={() => navigate(`/opportunites/${generateSlug(opp.id, opp.titre)}`)}
                onSave={() => onOpportunitySave && onOpportunitySave(opp.id)}
                saved={savedOpportunityIds.includes(opp.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* 5. SECTION TALENTS ASSOCIÉS */}
      {talents.length > 0 && (
        <section id="talents" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-px bg-[#59C749]" />
            <span
              className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Effectif & Pépites
            </span>
          </div>

          <h2
            className="text-white uppercase text-2xl lg:text-3xl font-black mb-8"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            TALENTS ASSOCIÉS À LA STRUCTURE
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {talents.map((talent) => (
              <TalentCard key={talent.id} talent={talent} />
            ))}
          </div>
        </section>
      )}

      {/* 6. SECTION CONTACTS & LOCALISATION */}
      <section id="contact" className="p-8 bg-[#071A11] border border-[#004020] space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-px bg-[#59C749]" />
          <span
            className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Canal Professionnel
          </span>
        </div>

        <h3
          className="text-white uppercase text-xl font-bold"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          CONTACTER LA STRUCTURE
        </h3>

        <div className="grid sm:grid-cols-3 gap-6 text-xs text-white/70" style={{ fontFamily: 'var(--font-body)' }}>
          <div>
            <div className="text-white/30 text-[9px] uppercase tracking-wider mb-1">Email officiel</div>
            <a href={`mailto:${organization.contact.email}`} className="text-white hover:text-[#59C749] font-semibold">
              {organization.contact.email}
            </a>
          </div>

          <div>
            <div className="text-white/30 text-[9px] uppercase tracking-wider mb-1">Téléphone administratif</div>
            <div className="text-white font-semibold">{organization.contact.telephone}</div>
          </div>

          <div>
            <div className="text-white/30 text-[9px] uppercase tracking-wider mb-1">Adresse physique</div>
            <div className="text-white font-semibold">{organization.contact.adresse}</div>
          </div>
        </div>
      </section>
    </div>
  );
};
