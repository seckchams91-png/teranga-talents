import React from 'react';
import { useOrganization } from '../context/OrganizationContext';
import { OrganizationDashboard } from '../features/organizations/OrganizationDashboard';

export const OrganizationDashboardPage: React.FC = () => {
  const {
    currentOrganization,
    organizationOpportunities,
    applications,
    shortlists,
    updateOrganization,
    publishOpportunity,
    updateOpportunityStatus,
    duplicateOpportunity,
    updateApplicationStatus,
    updateApplicationNotes,
    createShortlist,
    toggleTalentInShortlist,
    removeShortlist,
  } = useOrganization();

  return (
    <div className="min-h-screen" style={{ background: '#002D1B' }}>
      <OrganizationDashboard
        organization={currentOrganization}
        opportunities={organizationOpportunities}
        applications={applications}
        shortlists={shortlists}
        onUpdateOrganization={updateOrganization}
        onPublishOpportunity={publishOpportunity}
        onUpdateOpportunityStatus={updateOpportunityStatus}
        onDuplicateOpportunity={duplicateOpportunity}
        onUpdateApplicationStatus={updateApplicationStatus}
        onUpdateApplicationNotes={updateApplicationNotes}
        onCreateShortlist={createShortlist}
        onToggleTalentInShortlist={toggleTalentInShortlist}
        onRemoveShortlist={removeShortlist}
      />
    </div>
  );
};
