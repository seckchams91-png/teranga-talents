import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedContext';
import { TALENTS } from '../data/talents';
import { Talent } from '../types/talent';
import { TalentStatusBadge } from '../features/talents/TalentStatusBadge';
import { MinorProtectionBadge } from '../features/talents/MinorProtectionBadge';
import { generateSlug } from '../utils/helpers';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { role, currentTalent, logout } = useAuth();
  const { savedTalentIds, removeSavedTalent } = useSaved();

  const [activeTab, setActiveTab] = useState('overview');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const talent = currentTalent || TALENTS[0];

  const watchlistTalents = TALENTS.filter(
    (t: Talent) => savedTalentIds.includes(t.id) || [1, 3, 5].includes(t.id)
  );

  const tabs =
    role === 'professional'
      ? [
          ['overview', 'Tableau de bord'],
          ['watchlist', 'Watchlist'],
          ['messagerie', 'Messagerie'],
        ]
      : [
          ['overview', 'Tableau de bord'],
          ['videos', 'Mes vidéos'],
          ['upload', 'Uploader'],
          ['messagerie', 'Messagerie'],
        ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen pt-20 pb-24 px-5" style={{ background: '#002D1B' }}>
      <div className="max-w-6xl mx-auto">
        {/* Top bar */}
        <div
          className="flex items-center justify-between py-8 mb-8"
          style={{ borderBottom: '1px solid #004020' }}
        >
          <div>
            <div
              className="text-white/25 text-[10px] uppercase tracking-widest mb-1"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {role === 'talent'
                ? 'Athlète'
                : role === 'professional'
                ? 'Agent / Recruteur'
                : 'Structure'}
            </div>
            <h1
              className="text-white uppercase"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              {talent.prenom} {talent.nom}
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="text-xs text-white/20 hover:text-white uppercase tracking-widest cursor-pointer transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Déconnexion
          </button>
        </div>

        {/* Tab switcher */}
        <div
          className="flex gap-0.5 mb-10 p-1 overflow-x-auto"
          style={{ background: '#071A11', width: 'fit-content' }}
        >
          {tabs.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                activeTab === id
                  ? 'bg-white text-black'
                  : 'text-white/30 hover:text-white'
              }`}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { l: 'Vues vidéos', v: '6 924', c: 'white' },
                { l: 'Vidéos', v: `${talent.videos.length}`, c: '#59C749' },
                { l: 'Visites profil', v: '183', c: '#59C749' },
                { l: 'Messages reçus', v: '4', c: 'rgba(255,255,255,0.6)' },
              ].map((metric) => (
                <div
                  key={metric.l}
                  className="p-5"
                  style={{ background: '#071A11', border: '1px solid #004020' }}
                >
                  <div
                    className="font-black leading-none mb-2"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 34,
                      color: metric.c,
                    }}
                  >
                    {metric.v}
                  </div>
                  <div
                    className="text-white/25 text-[10px] uppercase tracking-widest"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {metric.l}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="p-5 flex items-center gap-4 mb-6"
              style={{ background: '#071A11', border: '1px solid #004020' }}
            >
              <img
                src={talent.photo}
                alt={talent.prenom}
                className="w-14 h-14 object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <div
                  className="text-white uppercase font-bold mb-1"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}
                >
                  {talent.prenom} {talent.nom}
                </div>
                <div
                  className="text-white/30 text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {talent.poste} · {talent.club} · {talent.taille}cm · Pied{' '}
                  {talent.pied.toLowerCase()}
                </div>
              </div>
              <TalentStatusBadge statut={talent.statut} />
            </div>

            <div
              className="p-5"
              style={{ background: '#071A11', border: '1px solid #004020' }}
            >
              <div
                className="text-white uppercase font-bold mb-2"
                style={{ fontFamily: 'var(--font-display)', fontSize: 13 }}
              >
                Booster mon profil
              </div>
              <p
                className="text-white/30 text-xs mb-4"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Mets ton profil en avant pendant 7 jours. Visible en priorité par les recruteurs.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  ['Wave', '500 FCFA / semaine', '#0071E3'],
                  ['Orange Money', '1 000 FCFA / semaine', '#FF6600'],
                ].map(([provider, price, color]) => (
                  <button
                    key={provider}
                    className="px-5 py-2.5 text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity"
                    style={{
                      background: color,
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {provider} — {price}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WATCHLIST (Agent) */}
        {activeTab === 'watchlist' && (
          <div className="space-y-3">
            <p
              className="text-white/25 text-xs mb-5 uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Talents sauvegardés — notifié à chaque mise à jour
            </p>
            {watchlistTalents.map((item: Talent) => (
              <div
                key={item.id}
                className="p-4 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                style={{ background: '#071A11', border: '1px solid #004020' }}
                onClick={() =>
                  navigate(`/talents/${generateSlug(item.id, `${item.prenom}-${item.nom}`)}`)
                }
              >
                <img
                  src={item.photo}
                  alt={item.prenom}
                  className="w-11 h-11 object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div
                    className="text-white font-bold text-sm"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.prenom} {item.nom}
                  </div>
                  <div
                    className="text-white/30 text-xs"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {item.poste} · {item.club} · {item.age} ans
                  </div>
                </div>
                <TalentStatusBadge statut={item.statut} />
                {item.mineur && <MinorProtectionBadge />}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSavedTalent(item.id);
                  }}
                  className="text-[10px] text-white/20 hover:text-red-400 cursor-pointer uppercase tracking-widest transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Retirer
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: MES VIDEOS */}
        {activeTab === 'videos' && (
          <div className="grid sm:grid-cols-2 gap-4">
            {talent.videos.map((vid) => (
              <div
                key={vid.id}
                style={{ background: '#071A11', border: '1px solid #004020' }}
              >
                <div className="relative h-44">
                  <img
                    src={vid.thumb}
                    alt={vid.titre}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.4)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.2)' }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="white"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {vid.titre}
                  </div>
                  <button
                    className="text-[10px] text-red-400 cursor-pointer uppercase tracking-widest hover:text-red-300"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Suppr.
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: UPLOAD */}
        {activeTab === 'upload' && (
          <div
            className="max-w-lg p-8"
            style={{ background: '#071A11', border: '1px solid #004020' }}
          >
            <h3
              className="text-white uppercase mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              Uploader une vidéo
            </h3>
            <p
              className="text-white/25 text-xs mb-6"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Les vidéos sont automatiquement compressées pour économiser votre connexion.
            </p>

            <div className="space-y-4">
              <div>
                <label
                  className="block text-[9px] font-bold uppercase tracking-widest mb-1.5 text-white/35"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Titre
                </label>
                <input
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="Buts de la saison 2025…"
                  className="w-full px-4 py-3 bg-[#071A11] text-white text-xs outline-none transition-all placeholder-white/20"
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                  }}
                />
              </div>

              <div>
                <label
                  className="block text-[9px] font-bold uppercase tracking-widest mb-1.5 text-white/35"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Lien vidéo (YouTube / TikTok / Vimeo)
                </label>
                <input
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=…"
                  className="w-full px-4 py-3 bg-[#071A11] text-white text-xs outline-none transition-all placeholder-white/20"
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                  }}
                />
              </div>

              <div
                className="flex flex-col items-center justify-center py-10 cursor-pointer hover:bg-white/5 transition-colors"
                style={{ border: '1px dashed rgba(255,255,255,0.1)' }}
              >
                <div
                  className="text-white/15 text-xs uppercase tracking-widest"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Ou importer directement · MP4, MOV max 500 Mo
                </div>
              </div>

              <button
                className="w-full py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
                style={{
                  background: '#59C749',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Publier la vidéo
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: MESSAGERIE */}
        {activeTab === 'messagerie' && (
          <div
            className="p-8 max-w-lg"
            style={{ background: '#071A11', border: '1px solid #004020' }}
          >
            <h3
              className="text-white uppercase mb-4"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              Messagerie
            </h3>
            <div
              className="p-3 mb-4 flex items-start gap-2"
              style={{ background: 'rgba(0,0,0,0.3)' }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#59C749"
                strokeWidth="2"
                className="flex-shrink-0 mt-0.5"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <p
                className="text-white/30 text-xs"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Tout contact direct vers un athlète de moins de 18 ans est bloqué. Passez par le
                club formateur ou le tuteur légal.
              </p>
            </div>
            <p
              className="text-white/15 text-xs uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Aucun message pour le moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
