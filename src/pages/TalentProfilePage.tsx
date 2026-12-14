import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { INITIAL_TALENTS } from '../data/talents';
import { TalentStatusBadge } from '../features/talents/TalentStatusBadge';
import { MinorProtectionBadge } from '../features/talents/MinorProtectionBadge';
import { VerifiedBadge } from '../components/Badge';
import { FeaturedTalentCard } from '../features/home/FeaturedTalentCard';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedContext';
import { calculateProfileCompletion } from '../utils/profileCompletion';
import { extractIdFromSlug } from '../utils/helpers';
import {
  COLOR_DARK_1,
  COLOR_DARK_2,
  COLOR_SURFACE_1,
  COLOR_SURFACE_2,
  COLOR_ACCENT,
  COLOR_LIGHT,
  COLOR_WHITE,
  BORDER_SUBTLE,
} from '../utils/mediaGenerators';

export const TalentProfilePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { loggedIn, role } = useAuth();
  const { isTalentSaved, toggleSaveTalent } = useSaved();

  const [activeTab, setActiveTab] = useState<string>('apercu');
  const [showContactModal, setShowContactModal] = useState<boolean>(false);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [showListModal, setShowListModal] = useState<boolean>(false);
  const [contactMessage, setContactMessage] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const talentId = extractIdFromSlug(slug);
  const talent = INITIAL_TALENTS.find((t) => t.id === talentId) || INITIAL_TALENTS[0];

  const completionScore = calculateProfileCompletion(talent);
  const saved = isTalentSaved(talent.id);

  const similarTalents = INITIAL_TALENTS.filter(
    (t) =>
      t.id !== talent.id &&
      (t.poste === talent.poste ||
        t.ville === talent.ville ||
        Math.abs(t.age - talent.age) <= 2)
  ).slice(0, 3);

  const tabs = [
    { id: 'apercu', label: 'Aperçu' },
    { id: 'videos', label: `Vidéos (${talent.videos.length})` },
    { id: 'performances', label: 'Performances' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'infos', label: 'Infos' },
  ];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleToggleSave = () => {
    if (!loggedIn) {
      navigate('/connexion');
      return;
    }
    toggleSaveTalent(talent.id);
  };

  return (
    <div className="min-h-screen pb-32" style={{ background: COLOR_DARK_2 }}>
      {/* Top banner / athlete header */}
      <div style={{ background: COLOR_DARK_1 }}>
        <div className="max-w-6xl mx-auto px-5 pt-24 pb-2">
          <button
            type="button"
            onClick={() => navigate('/talents')}
            className="flex items-center gap-2 text-white/30 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-widest mb-6"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>Retour aux talents</span>
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-5 pb-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Athlete Photo card */}
            <div className="relative flex-shrink-0" style={{ width: '100%', maxWidth: 340 }}>
              <div className="relative overflow-hidden" style={{ height: 420, background: COLOR_SURFACE_1 }}>
                <img
                  src={talent.photo}
                  alt={`${talent.prenom} ${talent.nom}`}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,13,7,0.7) 0%, transparent 60%)',
                  }}
                />
                {talent.mineur && (
                  <div className="absolute top-3 left-3">
                    <MinorProtectionBadge />
                  </div>
                )}
                {talent.verified && (
                  <div className="absolute top-3 right-3">
                    <VerifiedBadge />
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-[9px] text-white/40 uppercase tracking-widest"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Profil complété
                    </span>
                    <span
                      className="text-[9px] font-bold"
                      style={{
                        color: completionScore >= 80 ? COLOR_LIGHT : COLOR_WHITE,
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {completionScore}%
                    </span>
                  </div>
                  <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${completionScore}%`,
                        background: completionScore >= 80 ? COLOR_LIGHT : COLOR_WHITE,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div
                className="grid grid-cols-3 gap-px mt-px"
                style={{ background: BORDER_SUBTLE }}
              >
                {[
                  ['Taille', `${talent.taille} cm`],
                  ['Poids', `${talent.poids} kg`],
                  ['Pied', talent.pied],
                ].map(([label, val]) => (
                  <div key={label} className="p-3 text-center" style={{ background: COLOR_SURFACE_1 }}>
                    <div
                      className="text-white font-black leading-none mb-0.5"
                      style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}
                    >
                      {val}
                    </div>
                    <div
                      className="text-white/25 text-[9px] uppercase tracking-widest"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Athlete Info Header */}
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-3 py-1"
                    style={{
                      background: 'rgba(89,199,73,0.2)',
                      color: COLOR_LIGHT,
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {talent.discipline}
                  </span>
                  <TalentStatusBadge statut={talent.statut} />
                  {talent.mineur && (
                    <span
                      className="text-[10px] font-semibold text-white/40"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      · Autorisation parentale requise
                    </span>
                  )}
                </div>

                <h1
                  className="text-white uppercase mb-2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(32px,5vw,56px)',
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {talent.prenom} {talent.nom}
                </h1>

                <div
                  className="text-white/45 text-sm mb-4"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {talent.age} ans · {talent.nationalite}
                  {talent.double_nat ? ` / ${talent.double_nat}` : ''} · {talent.ville}, Sénégal
                </div>

                <div
                  className="p-4 mb-6 rounded-sm"
                  style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div
                        className="text-[9px] uppercase tracking-widest text-white/30 mb-0.5"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        Club actuel
                      </div>
                      <div
                        className="text-white font-bold text-sm"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {talent.club}
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className="text-[9px] uppercase tracking-widest text-white/30 mb-0.5"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        Division
                      </div>
                      <div
                        className="text-white/60 text-xs"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {talent.division}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (!loggedIn) {
                      navigate('/connexion');
                      return;
                    }
                    setShowContactModal(true);
                  }}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    background: COLOR_ACCENT,
                    color: 'white',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {talent.mineur ? 'Contacter le représentant' : 'Prendre contact'}
                </button>

                <button
                  type="button"
                  onClick={handleToggleSave}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer flex items-center gap-2"
                  style={{
                    border: `1px solid ${saved ? COLOR_LIGHT + '60' : BORDER_SUBTLE}`,
                    color: saved ? COLOR_LIGHT : 'rgba(255,255,255,0.4)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={saved ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  <span>{saved ? 'Enregistré' : 'Favori'}</span>
                </button>

                {(role === 'professional' || role === 'organization') && (
                  <button
                    type="button"
                    onClick={() => setShowListModal(true)}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer"
                    style={{
                      border: `1px solid ${BORDER_SUBTLE}`,
                      color: 'rgba(255,255,255,0.4)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    + Liste
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleShare}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer"
                  style={{
                    border: `1px solid ${BORDER_SUBTLE}`,
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {copiedLink ? 'Lien copié !' : 'Partager'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div style={{ background: COLOR_DARK_2, borderBottom: `1px solid ${BORDER_SUBTLE}` }}>
        <div className="max-w-6xl mx-auto px-5 flex gap-0 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="px-5 py-4 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all flex-shrink-0"
              style={{
                fontFamily: 'var(--font-body)',
                color: activeTab === tab.id ? COLOR_WHITE : 'rgba(255,255,255,0.3)',
                borderBottom:
                  activeTab === tab.id
                    ? `2px solid ${COLOR_LIGHT}`
                    : '2px solid transparent',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-6xl mx-auto px-5 py-10 space-y-12">
        {/* Aperçu Tab */}
        {activeTab === 'apercu' && (
          <div className="space-y-8">
            {talent.mineur && (
              <div
                className="p-5 rounded-sm"
                style={{
                  background: 'rgba(227,27,35,0.08)',
                  border: '1px solid rgba(227,27,35,0.3)',
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-red-400 font-bold text-sm">⚠</span>
                  <div>
                    <div
                      className="text-xs font-bold uppercase tracking-wider text-red-400 mb-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Profil mineur protégé
                    </div>
                    <p
                      className="text-white/60 text-xs leading-relaxed"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Ce profil est mineur et bénéficie des protections TERANGA TALENTS.
                      Les coordonnées personnelles ne sont pas publiques. Tout contact professionnel
                      doit passer par un représentant autorisé (tuteur légal ou académie affiliée).
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Video Highlight */}
            {talent.videos[0] && (
              <div>
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Vidéo principale
                </div>
                <div
                  className="relative rounded-sm overflow-hidden"
                  style={{ height: 380, background: COLOR_SURFACE_1 }}
                >
                  <img
                    src={talent.videos[0].thumb}
                    alt={talent.videos[0].titre}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    style={{ background: 'rgba(0,0,0,0.3)' }}
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                      style={{ background: COLOR_ACCENT }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-bold">{talent.videos[0].titre}</span>
                    <span className="text-white/50">{talent.videos[0].vues.toLocaleString('fr-FR')} vues</span>
                  </div>
                </div>
              </div>
            )}

            {/* Quick stats grid */}
            {talent.stats[0] && (
              <div>
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Saison actuelle ({talent.stats[0].saison})
                </div>
                <div className="grid grid-cols-3 gap-px" style={{ background: BORDER_SUBTLE }}>
                  {[
                    ['Buts marqués', talent.stats[0].buts],
                    ['Passes décisives', talent.stats[0].passes],
                    ['Matchs joués', talent.stats[0].matchs],
                  ].map(([label, val]) => (
                    <div key={label} className="p-6 text-center" style={{ background: COLOR_SURFACE_1 }}>
                      <div
                        className="text-white font-black leading-none mb-1 text-3xl"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {val}
                      </div>
                      <div
                        className="text-white/30 text-[10px] uppercase tracking-widest"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Vidéos Tab */}
        {activeTab === 'videos' && (
          <div className="space-y-6">
            <div
              className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Vidéos publiées ({talent.videos.length})
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {talent.videos.map((vid) => (
                <div
                  key={vid.id}
                  className="rounded-sm overflow-hidden group cursor-pointer"
                  style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
                >
                  <div className="relative" style={{ height: 200 }}>
                    <img src={vid.thumb} alt={vid.titre} className="w-full h-full object-cover" />
                    <div
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(0,0,0,0.4)' }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ background: COLOR_ACCENT }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-white font-bold text-sm mb-1">{vid.titre}</h4>
                    <div className="flex items-center justify-between text-white/30 text-xs">
                      <span>{vid.vues.toLocaleString('fr-FR')} vues</span>
                      <span>{vid.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performances Tab */}
        {activeTab === 'performances' && (
          <div className="space-y-6">
            <div
              className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Statistiques officielles par saison
            </div>
            <div
              className="overflow-x-auto rounded-sm"
              style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
            >
              <table className="w-full text-left text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                <thead className="text-[10px] uppercase tracking-widest text-white/35 border-b border-white/10">
                  <tr>
                    <th className="p-4">Saison</th>
                    <th className="p-4">Club</th>
                    <th className="p-4 text-center">Matchs</th>
                    <th className="p-4 text-center">Buts</th>
                    <th className="p-4 text-center">Passes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {talent.stats.map((s) => (
                    <tr key={s.saison} className="text-white/80">
                      <td className="p-4 font-semibold text-white">{s.saison}</td>
                      <td className="p-4 text-white/50">{s.club}</td>
                      <td className="p-4 text-center font-bold">{s.matchs}</td>
                      <td className="p-4 text-center font-bold" style={{ color: COLOR_LIGHT }}>
                        {s.buts}
                      </td>
                      <td className="p-4 text-center font-bold">{s.passes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Parcours Tab */}
        {activeTab === 'parcours' && (
          <div className="space-y-6">
            <div
              className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Historique en club et académie
            </div>
            <div className="space-y-3">
              <div
                className="p-5 rounded-sm flex items-center justify-between"
                style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
              >
                <div>
                  <div className="text-xs text-white/30 mb-0.5">Club actuel (depuis 2024)</div>
                  <div className="text-white font-bold text-base">{talent.club}</div>
                  <div className="text-white/40 text-xs">{talent.division}</div>
                </div>
                <span
                  className="text-[10px] font-semibold px-2 py-1 uppercase tracking-wide"
                  style={{ background: 'rgba(89,199,73,0.2)', color: COLOR_LIGHT }}
                >
                  En cours
                </span>
              </div>

              {talent.clubs_precedents.map((cp) => (
                <div
                  key={cp.club}
                  className="p-5 rounded-sm flex items-center justify-between"
                  style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
                >
                  <div>
                    <div className="text-xs text-white/30 mb-0.5">{cp.saisons}</div>
                    <div className="text-white font-bold text-base">{cp.club}</div>
                    <div className="text-white/40 text-xs">
                      {cp.matchs} matchs joués · {cp.buts} buts
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Infos Tab */}
        {activeTab === 'infos' && (
          <div className="space-y-6">
            <div
              className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Détails du profil & Données vérifiées
            </div>
            <div
              className="p-6 rounded-sm space-y-4"
              style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
            >
              {[
                ['Discipline', talent.discipline],
                ['Poste principal', talent.poste],
                ['Postes secondaires', talent.postes_secondaires.join(', ') || 'Aucun'],
                ['Statut contractuel', talent.statut],
                ['Pied dominant', talent.pied],
                ['Taille / Poids', `${talent.taille} cm / ${talent.poids} kg`],
                ['Nationalité', talent.nationalite],
                ['Ville de résidence', talent.ville],
                ['Vérification', talent.verified ? 'Vérifié par TERANGA TALENTS' : 'Non vérifié'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between text-sm">
                  <span className="text-white/35 text-xs uppercase tracking-widest">{k}</span>
                  <span className="text-white font-semibold">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Similar talents */}
        {similarTalents.length > 0 && (
          <div className="pt-10" style={{ borderTop: `1px solid ${BORDER_SUBTLE}` }}>
            <div
              className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Profils similaires à découvrir
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {similarTalents.map((sim) => (
                <FeaturedTalentCard key={sim.id} talent={sim} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5"
          style={{ background: 'rgba(0,10,5,0.9)', backdropFilter: 'blur(12px)' }}
        >
          <div
            className="w-full max-w-md p-8 rounded-sm text-left"
            style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
          >
            <h3
              className="text-white uppercase mb-2"
              style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}
            >
              {talent.mineur ? 'Contacter le représentant légal' : `Contacter ${talent.prenom}`}
            </h3>

            {talent.mineur ? (
              <p
                className="text-white/50 text-xs leading-relaxed mb-5"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Conformément aux règles de protection des mineurs de TERANGA TALENTS, ce message sera transmis au tuteur légal et à la direction sportive du club/académie affilié.
              </p>
            ) : (
              <p
                className="text-white/50 text-xs leading-relaxed mb-5"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Ce message sera transmis au joueur ou à son agent représentant.
              </p>
            )}

            <textarea
              rows={4}
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              placeholder="Présentez votre club/structure et votre proposition..."
              className="w-full px-4 py-3 rounded-sm text-white placeholder-white/25 outline-none text-sm mb-6"
              style={{
                background: COLOR_SURFACE_2,
                border: `1px solid ${BORDER_SUBTLE}`,
                fontFamily: 'var(--font-body)',
              }}
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="flex-1 py-2.5 text-xs text-white/40 hover:text-white uppercase tracking-wider"
                style={{ border: `1px solid ${BORDER_SUBTLE}` }}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  alert('Message envoyé avec succès !');
                  setShowContactModal(false);
                  setContactMessage('');
                }}
                className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                style={{ background: COLOR_ACCENT }}
              >
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5"
          style={{ background: 'rgba(0,10,5,0.9)', backdropFilter: 'blur(12px)' }}
        >
          <div
            className="w-full max-w-sm p-6 rounded-sm text-left"
            style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
          >
            <h3 className="text-white uppercase mb-4 text-sm font-bold">Partager le profil</h3>
            <button
              type="button"
              onClick={handleShare}
              className="w-full py-2.5 text-xs font-bold uppercase tracking-widest text-white mb-3"
              style={{ background: COLOR_ACCENT }}
            >
              {copiedLink ? 'Lien copié dans le presse-papier !' : 'Copier le lien direct'}
            </button>
            <button
              type="button"
              onClick={() => setShowShareModal(false)}
              className="w-full py-2 text-xs text-white/30"
              style={{ border: `1px solid ${BORDER_SUBTLE}` }}
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* Watchlist Modal */}
      {showListModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-5"
          style={{ background: 'rgba(0,10,5,0.9)', backdropFilter: 'blur(12px)' }}
        >
          <div
            className="w-full max-w-sm p-8 rounded-sm text-left"
            style={{ background: COLOR_SURFACE_1, border: `1px solid ${BORDER_SUBTLE}` }}
          >
            <h3
              className="text-white uppercase mb-5"
              style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700 }}
            >
              Ajouter à une liste
            </h3>
            <div className="space-y-2 mb-5">
              {['À observer', 'À contacter', 'U17 Dakar', 'Attaquants'].map((listName) => (
                <button
                  key={listName}
                  type="button"
                  onClick={() => {
                    alert(`Profil ajouté à la liste "${listName}"`);
                    setShowListModal(false);
                  }}
                  className="w-full py-3 text-left px-4 text-xs cursor-pointer hover:opacity-80"
                  style={{
                    background: COLOR_SURFACE_2,
                    border: `1px solid ${BORDER_SUBTLE}`,
                    color: 'rgba(255,255,255,0.6)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  + {listName}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowListModal(false)}
              className="w-full py-2 text-xs text-white/30 cursor-pointer"
              style={{ border: `1px solid ${BORDER_SUBTLE}` }}
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
