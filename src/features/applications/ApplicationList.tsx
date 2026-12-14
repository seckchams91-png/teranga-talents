import React, { useState, useMemo } from 'react';
import { CandidateApplication, ApplicationStatus } from '../../types/application';
import { Opportunity } from '../../types/opportunity';
import { Shortlist } from '../../types/shortlist';
import { TALENTS } from '../../data/talents';
import { ApplicationCard } from './ApplicationCard';
import { ApplicationDetail } from './ApplicationDetail';

interface ApplicationListProps {
  applications: CandidateApplication[];
  opportunities: Opportunity[];
  shortlists: Shortlist[];
  onUpdateStatus: (appId: string, newStatus: ApplicationStatus) => void;
  onUpdateNotes: (appId: string, notes: string) => void;
  onToggleShortlist: (shortlistId: string, talentId: number) => void;
  onCreateShortlist: (nom: string, description: string) => Shortlist;
  selectedOppId?: number | null;
}

export const ApplicationList: React.FC<ApplicationListProps> = ({
  applications,
  opportunities,
  shortlists,
  onUpdateStatus,
  onUpdateNotes,
  onToggleShortlist,
  onCreateShortlist,
  selectedOppId = null,
}) => {
  const [filterOppId, setFilterOppId] = useState<number | 'all'>(selectedOppId || 'all');
  const [filterStatus, setFilterStatus] = useState<string>('Toutes');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(
    applications[0]?.id || null
  );

  const statuses = ['Toutes', 'Nouvelle', 'À étudier', 'Présélectionnée', 'Invitée', 'Refusée'];

  // Filter applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      if (filterOppId !== 'all' && app.opportunityId !== filterOppId) {
        return false;
      }
      if (filterStatus !== 'Toutes' && app.statut !== filterStatus) {
        return false;
      }
      if (searchQuery) {
        const talent = TALENTS.find((t) => t.id === app.talentId);
        if (!talent) return false;
        const q = searchQuery.toLowerCase();
        const match =
          `${talent.prenom} ${talent.nom} ${talent.poste} ${talent.club} ${talent.ville}`
            .toLowerCase()
            .includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [applications, filterOppId, filterStatus, searchQuery]);

  const currentSelectedApp = useMemo(() => {
    return (
      applications.find((a) => a.id === selectedAppId) ||
      filteredApps[0] ||
      applications[0] ||
      null
    );
  }, [applications, selectedAppId, filteredApps]);

  const selectedTalent = useMemo(() => {
    if (!currentSelectedApp) return null;
    return TALENTS.find((t) => t.id === currentSelectedApp.talentId) || TALENTS[0];
  }, [currentSelectedApp]);

  const selectedOpp = useMemo(() => {
    if (!currentSelectedApp) return null;
    return opportunities.find((o) => o.id === currentSelectedApp.opportunityId) || opportunities[0];
  }, [currentSelectedApp, opportunities]);

  return (
    <div className="space-y-6">
      {/* Top Filter Bar */}
      <div className="p-5 bg-[#071A11] border border-[#004020]">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Opportunity selector */}
          <div className="flex items-center gap-3">
            <label
              className="text-[10px] font-bold uppercase tracking-widest text-white/30 whitespace-nowrap"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Opportunité :
            </label>
            <select
              value={filterOppId}
              onChange={(e) =>
                setFilterOppId(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="p-2 bg-[#002D1B] border border-[#004020] text-xs text-white outline-none cursor-pointer"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <option value="all">Toutes les opportunités ({applications.length})</option>
              {opportunities.map((opp) => {
                const count = applications.filter((a) => a.opportunityId === opp.id).length;
                return (
                  <option key={opp.id} value={opp.id}>
                    {opp.titre} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Search box */}
          <div className="flex-1 max-w-sm">
            <input
              type="text"
              placeholder="Rechercher un candidat, poste, club…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 bg-[#002D1B] border border-[#004020] text-xs text-white outline-none placeholder-white/20"
              style={{ fontFamily: 'var(--font-body)' }}
            />
          </div>
        </div>

        {/* Status filters */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-white/5">
          <span
            className="text-[10px] font-bold uppercase tracking-widest text-white/30 mr-2 flex-shrink-0"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Statut :
          </span>
          {statuses.map((st) => {
            const isSelected = filterStatus === st;
            const count =
              st === 'Toutes'
                ? applications.filter(
                    (a) => filterOppId === 'all' || a.opportunityId === filterOppId
                  ).length
                : applications.filter(
                    (a) =>
                      (filterOppId === 'all' || a.opportunityId === filterOppId) &&
                      a.statut === st
                  ).length;

            return (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-wider cursor-pointer whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#59C749] text-white'
                    : 'bg-[#002D1B] text-white/40 hover:text-white border border-[#004020]'
                }`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {st} <span className="opacity-60 text-[9px]">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-pane ATS interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
        {/* Left pane: Candidats list */}
        <div className="lg:col-span-5 space-y-3 max-h-[750px] overflow-y-auto pr-1">
          {filteredApps.length === 0 ? (
            <div className="p-12 text-center bg-[#071A11] border border-[#004020]">
              <div className="text-white/40 font-bold uppercase mb-2">
                Aucune candidature trouvée
              </div>
              <p className="text-white/25 text-xs">
                Modifiez vos filtres ou sélectionnez une autre opportunité.
              </p>
            </div>
          ) : (
            filteredApps.map((app) => {
              const talent = TALENTS.find((t) => t.id === app.talentId) || TALENTS[0];
              return (
                <ApplicationCard
                  key={app.id}
                  application={app}
                  talent={talent}
                  shortlists={shortlists}
                  onSelect={() => setSelectedAppId(app.id)}
                  isSelected={currentSelectedApp?.id === app.id}
                />
              );
            })
          )}
        </div>

        {/* Right pane: Dossier détail */}
        <div className="lg:col-span-7">
          {currentSelectedApp && selectedTalent && selectedOpp ? (
            <ApplicationDetail
              application={currentSelectedApp}
              talent={selectedTalent}
              opportunity={selectedOpp}
              shortlists={shortlists}
              onUpdateStatus={(newStatus) =>
                onUpdateStatus(currentSelectedApp.id, newStatus)
              }
              onUpdateNotes={(notes) =>
                onUpdateNotes(currentSelectedApp.id, notes)
              }
              onToggleShortlist={onToggleShortlist}
              onCreateShortlist={onCreateShortlist}
            />
          ) : (
            <div className="p-16 text-center bg-[#071A11] border border-[#004020] h-full flex flex-col items-center justify-center">
              <div className="text-3xl mb-3">📁</div>
              <div className="text-white font-bold uppercase mb-2">
                Sélectionnez une candidature
              </div>
              <p className="text-white/35 text-xs max-w-sm">
                Cliquez sur un profil à gauche pour inspecter le dossier complet, évaluer les
                vidéos et changer le statut de recrutement.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
