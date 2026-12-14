import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useOrganization } from '../context/OrganizationContext';
import { useSaved } from '../context/SavedContext';
import { ORGANIZATIONS } from '../data/organizations';
import { OPPORTUNITIES } from '../data/opportunities';
import { TALENTS } from '../data/talents';
import { Talent } from '../types/talent';
import { Opportunity } from '../types/opportunity';
import { OrganizationHeader } from '../features/organizations/OrganizationHeader';
import { OrganizationProfile } from '../features/organizations/OrganizationProfile';
import { Footer } from '../components/Footer';

export const OrganizationProfilePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { currentOrganization, organizationOpportunities } = useOrganization();
  const { isOpportunitySaved, toggleSaveOpportunity } = useSaved();

  // Find organization by slug
  const organization = useMemo(() => {
    if (!slug) return currentOrganization;
    const found = ORGANIZATIONS.find((org) => org.slug === slug);
    if (found) {
      // If it's the current organization, use updated state from context
      if (found.id === currentOrganization.id) {
        return currentOrganization;
      }
      return found;
    }
    return currentOrganization;
  }, [slug, currentOrganization]);

  // Opportunities for this organization
  const orgOpportunities = useMemo(() => {
    if (organization.id === currentOrganization.id) {
      return organizationOpportunities;
    }
    return OPPORTUNITIES.filter(
      (opp: Opportunity) =>
        opp.structure.toLowerCase().includes(organization.nom.toLowerCase()) ||
        opp.structure.toLowerCase().includes(organization.ville.toLowerCase())
    );
  }, [organization, currentOrganization, organizationOpportunities]);

  // Talents associated with this club or academy
  const associatedTalents = useMemo(() => {
    return TALENTS.filter((t: Talent) => {
      const matchClub =
        organization.nom.toLowerCase().includes(t.club.toLowerCase()) ||
        t.club.toLowerCase().includes(organization.nom.toLowerCase());
      const matchRegion = t.ville.toLowerCase() === organization.ville.toLowerCase();
      return matchClub || (organization.slug.includes('teranga') && matchRegion);
    });
  }, [organization]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const savedOppIds = orgOpportunities
    .filter((o) => isOpportunitySaved(o.id))
    .map((o) => o.id);

  return (
    <div className="min-h-screen" style={{ background: '#002D1B' }}>
      {/* 1. HERO STRUCTURE */}
      <OrganizationHeader
        organization={organization}
        onScrollToOpportunities={() => scrollToSection('opportunites')}
        onContactClick={() => scrollToSection('contact')}
      />

      {/* Subnav Sticky Strip */}
      <div
        className="sticky top-[56px] lg:top-[72px] z-30 border-b border-[#004020]"
        style={{ background: 'rgba(7, 26, 17, 0.95)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6 overflow-x-auto py-3 text-xs uppercase tracking-widest font-semibold" style={{ scrollbarWidth: 'none' }}>
          {[
            ['a-propos', 'À Propos'],
            ['equipes', `Équipes (${organization.equipes.length})`],
            ['infrastructures', `Infrastructures (${organization.infrastructures.length})`],
            ['opportunites', `Opportunités (${orgOpportunities.length})`],
            ['talents', `Talents Associés (${associatedTalents.length})`],
            ['contact', 'Contact'],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="text-white/40 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. MAIN PROFILE SECTIONS */}
      <main className="max-w-7xl mx-auto px-6 pt-12">
        <OrganizationProfile
          organization={organization}
          opportunities={orgOpportunities}
          talents={associatedTalents}
          onOpportunitySave={toggleSaveOpportunity}
          savedOpportunityIds={savedOppIds}
        />
      </main>

      <Footer />
    </div>
  );
};
