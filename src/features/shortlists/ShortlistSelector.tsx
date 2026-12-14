import React, { useState } from 'react';
import { Shortlist } from '../../types/shortlist';

interface ShortlistSelectorProps {
  talentId: number;
  shortlists: Shortlist[];
  selectedShortlistIds: string[];
  onToggleShortlist: (shortlistId: string, talentId: number) => void;
  onCreateShortlist: (nom: string, description: string) => Shortlist;
}

export const ShortlistSelector: React.FC<ShortlistSelectorProps> = ({
  talentId,
  shortlists,
  selectedShortlistIds,
  onToggleShortlist,
  onCreateShortlist,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newNom, setNewNom] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNom.trim()) return;
    const created = onCreateShortlist(newNom.trim(), newDesc.trim());
    onToggleShortlist(created.id, talentId);
    setNewNom('');
    setNewDesc('');
    setIsCreating(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white border border-[#004020] hover:border-white/30 bg-[#002D1B] transition-all cursor-pointer flex items-center gap-1.5"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        <span>📑 Shortlist</span>
        {selectedShortlistIds.length > 0 && (
          <span className="px-1.5 py-0.2 text-[9px] bg-[#59C749] text-white font-bold rounded-full">
            {selectedShortlistIds.length}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setIsOpen(false);
              setIsCreating(false);
            }}
          />
          <div
            className="absolute right-0 top-full mt-2 w-64 p-3 bg-[#071A11] border border-[#004020] shadow-2xl z-50 text-xs"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <div className="text-[9px] font-bold uppercase tracking-widest text-white/30 mb-2 pb-1 border-b border-white/5 flex items-center justify-between">
              <span>Classer ce profil</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/25 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!isCreating ? (
              <>
                <div className="space-y-1 max-h-48 overflow-y-auto mb-3">
                  {shortlists.length === 0 ? (
                    <div className="text-white/30 py-2 text-center text-[11px]">
                      Aucune shortlist créée.
                    </div>
                  ) : (
                    shortlists.map((sl) => {
                      const isChecked = selectedShortlistIds.includes(sl.id);
                      return (
                        <label
                          key={sl.id}
                          className="flex items-center gap-2.5 p-1.5 hover:bg-white/5 cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => onToggleShortlist(sl.id, talentId)}
                            className="accent-[#59C749] cursor-pointer"
                          />
                          <span
                            className="truncate font-medium"
                            style={{ color: isChecked ? '#59C749' : 'rgba(255,255,255,0.7)' }}
                          >
                            {sl.nom}
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>

                <button
                  onClick={() => setIsCreating(true)}
                  className="w-full py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#59C749] hover:bg-[#59C749]/10 border border-[#59C749]/40 cursor-pointer transition-all text-center block"
                >
                  + Nouvelle shortlist
                </button>
              </>
            ) : (
              <form onSubmit={handleCreate} className="space-y-2">
                <input
                  type="text"
                  placeholder="Nom (ex: Défenseurs U19)"
                  value={newNom}
                  onChange={(e) => setNewNom(e.target.value)}
                  className="w-full p-2 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749]"
                  autoFocus
                />
                <input
                  type="text"
                  placeholder="Description (optionnel)"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full p-2 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749]"
                />
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="flex-1 py-1 text-[10px] text-white/30 hover:text-white border border-[#004020]"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-1 text-[10px] font-bold bg-[#59C749] text-white uppercase"
                  >
                    Créer
                  </button>
                </div>
              </form>
            )}
          </div>
        </>
      )}
    </div>
  );
};
