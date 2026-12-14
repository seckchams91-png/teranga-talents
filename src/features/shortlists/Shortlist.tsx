import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shortlist as ShortlistType } from '../../types/shortlist';
import { Talent } from '../../types/talent';
import { TALENTS } from '../../data/talents';
import { TalentCard } from '../talents/TalentCard';

interface ShortlistProps {
  shortlists: ShortlistType[];
  onCreateShortlist: (nom: string, description: string, couleur?: string) => ShortlistType;
  onToggleTalent: (shortlistId: string, talentId: number) => void;
  onRemoveShortlist: (shortlistId: string) => void;
}

export const Shortlist: React.FC<ShortlistProps> = ({
  shortlists,
  onCreateShortlist,
  onToggleTalent,
  onRemoveShortlist,
}) => {
  const navigate = useNavigate();
  const [activeShortlistId, setActiveShortlistId] = useState<string>(
    shortlists[0]?.id || ''
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [couleur, setCouleur] = useState('#59C749');

  const activeShortlist =
    shortlists.find((sl) => sl.id === activeShortlistId) || shortlists[0];

  const talentsInActiveShortlist = activeShortlist
    ? TALENTS.filter((t: Talent) => activeShortlist.talentIds.includes(t.id))
    : [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim()) return;
    const created = onCreateShortlist(nom.trim(), description.trim(), couleur);
    setActiveShortlistId(created.id);
    setNom('');
    setDescription('');
    setIsModalOpen(false);
  };

  const colors = ['#59C749', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

  return (
    <div className="space-y-8">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-[#071A11] border border-[#004020]">
        <div>
          <h2
            className="text-white font-bold text-xl uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Listes de Repérage & Shortlists
          </h2>
          <p
            className="text-white/40 text-xs mt-1"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Organisez vos profils favoris par thématique, promotion ou besoin de recrutement.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer transition-all flex items-center justify-center gap-2"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <span>+</span>
          <span>Créer une shortlist</span>
        </button>
      </div>

      {/* Shortlist Tabs / Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
        {shortlists.map((sl) => {
          const isActive = activeShortlist?.id === sl.id;
          return (
            <button
              key={sl.id}
              onClick={() => setActiveShortlistId(sl.id)}
              className={`px-4 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer transition-all flex items-center gap-2.5 whitespace-nowrap border ${
                isActive
                  ? 'bg-[#004020] text-white border-[#59C749]'
                  : 'bg-[#071A11] text-white/40 hover:text-white/80 border-[#004020]'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: sl.couleur || '#59C749' }}
              />
              <span>{sl.nom}</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-black/40 rounded text-white/70">
                {sl.talentIds.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Shortlist Details & Talents Grid */}
      {activeShortlist ? (
        <div className="space-y-6">
          <div className="p-5 bg-[#071A11] border border-[#004020] flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: activeShortlist.couleur || '#59C749' }}
                />
                <h3
                  className="text-white text-lg font-bold uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeShortlist.nom}
                </h3>
              </div>
              {activeShortlist.description && (
                <p className="text-white/40 text-xs mt-1 ml-6">
                  {activeShortlist.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-white/30 text-xs">
                Créée le {new Date(activeShortlist.dateCreation).toLocaleDateString('fr-FR')}
              </span>
              {shortlists.length > 1 && (
                <button
                  onClick={() => onRemoveShortlist(activeShortlist.id)}
                  className="text-xs text-white/30 hover:text-red-400 uppercase tracking-widest cursor-pointer px-2 py-1 transition-colors"
                >
                  Supprimer
                </button>
              )}
            </div>
          </div>

          {talentsInActiveShortlist.length === 0 ? (
            <div className="py-16 text-center bg-[#071A11] border border-[#004020]">
              <div className="text-3xl mb-3">👥</div>
              <h4 className="text-white uppercase font-bold text-base mb-2">
                Aucun talent dans cette shortlist
              </h4>
              <p className="text-white/30 text-xs mb-6 max-w-md mx-auto">
                Ajoutez des talents depuis la liste des candidatures ou depuis le moteur de
                recherche des talents.
              </p>
              <button
                onClick={() => navigate('/talents')}
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest bg-[#59C749] text-white hover:bg-[#4eb53f] cursor-pointer"
              >
                Explorer les talents
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {talentsInActiveShortlist.map((talent: Talent) => (
                <div key={talent.id} className="relative group">
                  <TalentCard talent={talent} />
                  {/* Remove from shortlist action overlay */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTalent(activeShortlist.id, talent.id);
                    }}
                    className="absolute top-2 right-2 z-10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider bg-black/80 hover:bg-red-950 text-white/70 hover:text-red-300 border border-white/20 transition-all cursor-pointer"
                  >
                    Retirer ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 text-center text-white/30">Aucune shortlist active.</div>
      )}

      {/* Create Shortlist Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 bg-[#071A11] border border-[#004020] space-y-4">
            <h3
              className="text-white font-bold text-lg uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Nouvelle Shortlist
            </h3>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
                  Nom de la liste
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Attaquants U17, Priorité Mercato…"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
                  Description / Objectif
                </label>
                <textarea
                  placeholder="Critères recherchés, dates d'évaluation…"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">
                  Couleur d'étiquette
                </label>
                <div className="flex gap-3">
                  {colors.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setCouleur(c)}
                      className={`w-7 h-7 rounded-full transition-transform ${
                        couleur === c ? 'scale-125 ring-2 ring-white' : 'opacity-70 hover:opacity-100'
                      }`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 text-xs text-white/40 hover:text-white border border-[#004020] uppercase font-semibold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-xs font-bold uppercase tracking-widest bg-[#59C749] hover:bg-[#4eb53f] text-white cursor-pointer"
                >
                  Créer la liste
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
