import React, { createContext, useContext, useState } from 'react';
import { Organization } from '../types/organization';
import { Opportunity } from '../types/opportunity';
import { CandidateApplication, ApplicationStatus } from '../types/application';
import { Shortlist } from '../types/shortlist';
import { ORGANIZATIONS, INITIAL_APPLICATIONS, INITIAL_SHORTLISTS } from '../data/organizations';
import { OPPORTUNITIES } from '../data/opportunities';

interface OrganizationContextType {
  currentOrganization: Organization;
  updateOrganization: (updated: Partial<Organization>) => void;
  organizationOpportunities: Opportunity[];
  publishOpportunity: (oppData: Omit<Opportunity, 'id' | 'structure' | 'verified' | 'demo'>) => Opportunity;
  updateOpportunityStatus: (oppId: number, newStatus: Opportunity['statut']) => void;
  duplicateOpportunity: (oppId: number) => void;
  applications: CandidateApplication[];
  updateApplicationStatus: (appId: string, newStatus: ApplicationStatus) => void;
  updateApplicationNotes: (appId: string, notes: string) => void;
  shortlists: Shortlist[];
  createShortlist: (nom: string, description: string, couleur?: string) => Shortlist;
  toggleTalentInShortlist: (shortlistId: string, talentId: number) => void;
  removeShortlist: (shortlistId: string) => void;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export const OrganizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentOrganization, setCurrentOrganization] = useState<Organization>(ORGANIZATIONS[0]);

  // Initial opportunities linked to current organization name
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    return OPPORTUNITIES.filter(
      (opp) => opp.structure.toLowerCase().includes('teranga') || opp.structure === ORGANIZATIONS[0].nom
    );
  });

  const [applications, setApplications] = useState<CandidateApplication[]>(INITIAL_APPLICATIONS);
  const [shortlists, setShortlists] = useState<Shortlist[]>(INITIAL_SHORTLISTS);

  const updateOrganization = (updated: Partial<Organization>) => {
    setCurrentOrganization((prev) => ({
      ...prev,
      ...updated,
      contact: {
        ...prev.contact,
        ...(updated.contact || {}),
      },
    }));
  };

  const publishOpportunity = (
    oppData: Omit<Opportunity, 'id' | 'structure' | 'verified' | 'demo'>
  ): Opportunity => {
    const newOpp: Opportunity = {
      ...oppData,
      id: Date.now(),
      structure: currentOrganization.nom,
      verified: currentOrganization.verified,
      demo: true, // Always tag as demo in prototype
    };

    setOpportunities((prev) => [newOpp, ...prev]);
    return newOpp;
  };

  const updateOpportunityStatus = (oppId: number, newStatus: Opportunity['statut']) => {
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === oppId ? { ...opp, statut: newStatus } : opp))
    );
  };

  const duplicateOpportunity = (oppId: number) => {
    const target = opportunities.find((o) => o.id === oppId);
    if (!target) return;

    const duplicated: Opportunity = {
      ...target,
      id: Date.now(),
      titre: `${target.titre} (Copie)`,
      statut: 'Ouverte',
      demo: true,
    };

    setOpportunities((prev) => [duplicated, ...prev]);
  };

  const updateApplicationStatus = (appId: string, newStatus: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, statut: newStatus } : app))
    );
  };

  const updateApplicationNotes = (appId: string, notes: string) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, notesInternes: notes } : app))
    );
  };

  const createShortlist = (nom: string, description: string, couleur: string = '#59C749'): Shortlist => {
    const newSl: Shortlist = {
      id: `sl-${Date.now()}`,
      nom,
      description,
      couleur,
      talentIds: [],
      dateCreation: new Date().toISOString().split('T')[0],
    };
    setShortlists((prev) => [...prev, newSl]);
    return newSl;
  };

  const toggleTalentInShortlist = (shortlistId: string, talentId: number) => {
    setShortlists((prev) =>
      prev.map((sl) => {
        if (sl.id !== shortlistId) return sl;
        const exists = sl.talentIds.includes(talentId);
        return {
          ...sl,
          talentIds: exists
            ? sl.talentIds.filter((id) => id !== talentId)
            : [...sl.talentIds, talentId],
        };
      })
    );

    // Also update shortlistIds inside application if matching
    setApplications((prev) =>
      prev.map((app) => {
        if (app.talentId !== talentId) return app;
        const inSl = app.shortlistIds.includes(shortlistId);
        return {
          ...app,
          shortlistIds: inSl
            ? app.shortlistIds.filter((id) => id !== shortlistId)
            : [...app.shortlistIds, shortlistId],
        };
      })
    );
  };

  const removeShortlist = (shortlistId: string) => {
    setShortlists((prev) => prev.filter((sl) => sl.id !== shortlistId));
  };

  return (
    <OrganizationContext.Provider
      value={{
        currentOrganization,
        updateOrganization,
        organizationOpportunities: opportunities,
        publishOpportunity,
        updateOpportunityStatus,
        duplicateOpportunity,
        applications,
        updateApplicationStatus,
        updateApplicationNotes,
        shortlists,
        createShortlist,
        toggleTalentInShortlist,
        removeShortlist,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
};

export const useOrganization = (): OrganizationContextType => {
  const context = useContext(OrganizationContext);
  if (!context) {
    throw new Error('useOrganization must be used within an OrganizationProvider');
  }
  return context;
};
