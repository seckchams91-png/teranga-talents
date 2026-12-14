import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/user';
import { POSITIONS, DIVISIONS, NATIONALITIES } from '../data/sports';
import { REGIONS_LIST } from '../data/regions';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [role, setRole] = useState<UserRole | null>(null);
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    password: '',
    dob: '',
    nationalite: '',
    double_nat: '',
    ville: '',
    taille: '',
    poids: '',
    pied: '',
    poste: '',
    postes_sec: '',
    club: '',
    division: '',
    statut: '',
    licence: '',
    agence: '',
    pays: '',
    nom_club: '',
    division_club: '',
    categorie: '',
    besoins: '',
    bio: '',
  });

  const updateField = (field: string, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const maxSteps = role === 'talent' ? 3 : 2;

  // Step 0: Role Selection
  if (!role) {
    return (
      <div
        className="min-h-screen pt-32 pb-20 px-5 flex items-start justify-center"
        style={{ background: '#002D1B' }}
      >
        <div className="w-full max-w-xl">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px" style={{ background: '#59C749' }} />
              <span
                className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Inscription
              </span>
            </div>
            <h2
              className="text-white uppercase mb-2"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 30,
                fontWeight: 800,
              }}
            >
              Je m'inscris en tant que…
            </h2>
            <p
              className="text-white/35 text-sm"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Choisis ton profil pour une inscription adaptée à ta situation.
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {(
              [
                ['talent', 'Athlète / Sportif', 'Crée ta vitrine, publie tes vidéos et accède aux recruteurs'],
                ['professional', 'Agent / Recruteur', 'Découvrez des talents, gérez votre watchlist'],
                ['organization', 'Club / Centre de formation', 'Publiez vos besoins et recevez des candidatures'],
              ] as const
            ).map(([r, title, desc]) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className="w-full p-5 text-left cursor-pointer transition-all group flex items-center justify-between"
                style={{
                  background: '#071A11',
                  border: '1px solid #004020',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#004020';
                }}
              >
                <div>
                  <div
                    className="text-white uppercase font-bold mb-1"
                    style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}
                  >
                    {title}
                  </div>
                  <div
                    className="text-white/35 text-xs"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {desc}
                  </div>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white/20 group-hover:text-white/60 transition-colors flex-shrink-0"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>

          <div
            className="p-4 flex items-start gap-3"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#59C749"
              strokeWidth="2"
              className="flex-shrink-0 mt-0.5"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <p
              className="text-white/40 text-xs leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <strong className="text-white/60">Charte anti-escroquerie :</strong> Aucun agent
              légitime ne vous demandera de l'argent pour un essai en Europe. Si vous recevez ce type
              de demande, signalez-le immédiatement.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleNextOrSubmit = () => {
    if (step < maxSteps) {
      setStep((s) => s + 1);
    } else {
      register(role, {
        prenom: formData.prenom,
        nom: formData.nom,
        ville: formData.ville,
        nationalite: formData.nationalite,
        taille: formData.taille ? Number(formData.taille) : undefined,
        poids: formData.poids ? Number(formData.poids) : undefined,
        pied: (formData.pied as any) || 'Droit',
        poste: formData.poste,
        club: formData.club,
        division: formData.division,
        statut: (formData.statut as any) || 'Recherche un agent',
        bio: formData.bio,
      });
      navigate('/dashboard');
    }
  };

  const labelStyle = 'block text-[9px] font-bold uppercase tracking-widest mb-1.5 text-white/35';
  const inputStyle =
    'w-full px-4 py-3 bg-[#071A11] text-white text-xs outline-none transition-all placeholder-white/20';

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-5 flex items-start justify-center"
      style={{ background: '#002D1B' }}
    >
      <div className="w-full max-w-xl">
        {/* Step indicators */}
        <div className="flex items-center gap-2 mb-8">
          {Array.from({ length: maxSteps }, (_, idx) => (
            <div key={idx} className="flex items-center gap-2 flex-1">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                style={{
                  background:
                    step > idx + 1 ? '#59C749' : step === idx + 1 ? 'white' : '#071A11',
                  color:
                    step >= idx + 1 ? (step > idx + 1 ? 'white' : 'black') : 'rgba(255,255,255,0.2)',
                  border: step === idx + 1 ? 'none' : '1px solid #004020',
                }}
              >
                {step > idx + 1 ? '✓' : idx + 1}
              </div>
              {idx < maxSteps - 1 && (
                <div
                  className="flex-1 h-px"
                  style={{ background: step > idx + 1 ? '#59C749' : '#004020' }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step container */}
        <div
          className="p-8"
          style={{ background: '#071A11', border: '1px solid #004020' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => {
                if (step === 1) setRole(null);
                else setStep((s) => s - 1);
              }}
              className="text-white/25 hover:text-white text-xs cursor-pointer transition-colors uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              ← Retour
            </button>
          </div>

          {/* STEP 1: Basic credentials */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Prénom
                  </label>
                  <input
                    value={formData.prenom}
                    onChange={(e) => updateField('prenom', e.target.value)}
                    placeholder="Mamadou"
                    className={inputStyle}
                    style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                  />
                </div>
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Nom
                  </label>
                  <input
                    value={formData.nom}
                    onChange={(e) => updateField('nom', e.target.value)}
                    placeholder="Diop"
                    className={inputStyle}
                    style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                  />
                </div>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="mamadou@email.com"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Date de naissance
                </label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => updateField('dob', e.target.value)}
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="••••••••"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>
            </div>
          )}

          {/* STEP 2: Joueur details */}
          {step === 2 && role === 'talent' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Nationalité
                  </label>
                  <select
                    value={formData.nationalite}
                    onChange={(e) => updateField('nationalite', e.target.value)}
                    className={inputStyle}
                    style={{
                      border: '1px solid #004020',
                      fontFamily: 'var(--font-body)',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="">Choisir</option>
                    {NATIONALITIES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Double nationalité
                  </label>
                  <select
                    value={formData.double_nat}
                    onChange={(e) => updateField('double_nat', e.target.value)}
                    className={inputStyle}
                    style={{
                      border: '1px solid #004020',
                      fontFamily: 'var(--font-body)',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="">Aucune</option>
                    {NATIONALITIES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Région / Ville
                </label>
                <select
                  value={formData.ville}
                  onChange={(e) => updateField('ville', e.target.value)}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Choisir</option>
                  {REGIONS_LIST.map((r: string) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Taille (cm)
                  </label>
                  <input
                    type="number"
                    value={formData.taille}
                    onChange={(e) => updateField('taille', e.target.value)}
                    placeholder="178"
                    className={inputStyle}
                    style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                  />
                </div>
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Poids (kg)
                  </label>
                  <input
                    type="number"
                    value={formData.poids}
                    onChange={(e) => updateField('poids', e.target.value)}
                    placeholder="72"
                    className={inputStyle}
                    style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                  />
                </div>
                <div>
                  <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                    Pied fort
                  </label>
                  <select
                    value={formData.pied}
                    onChange={(e) => updateField('pied', e.target.value)}
                    className={inputStyle}
                    style={{
                      border: '1px solid #004020',
                      fontFamily: 'var(--font-body)',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="">-</option>
                    <option value="Droit">Droit</option>
                    <option value="Gauche">Gauche</option>
                    <option value="Ambidextre">Ambidextre</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Poste principal
                </label>
                <select
                  value={formData.poste}
                  onChange={(e) => updateField('poste', e.target.value)}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Choisir</option>
                  {POSITIONS.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Club actuel
                </label>
                <input
                  value={formData.club}
                  onChange={(e) => updateField('club', e.target.value)}
                  placeholder="ASC Jaraaf, Génération Foot…"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Division / Niveau
                </label>
                <select
                  value={formData.division}
                  onChange={(e) => updateField('division', e.target.value)}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Choisir</option>
                  {DIVISIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Statut contractuel
                </label>
                <select
                  value={formData.statut}
                  onChange={(e) => updateField('statut', e.target.value)}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Choisir</option>
                  <option value="Sous contrat">Sous contrat</option>
                  <option value="Agent libre">Agent libre</option>
                  <option value="Recherche un agent">Recherche un agent</option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 3: Joueur Bio & Media */}
          {step === 3 && role === 'talent' && (
            <div className="space-y-5">
              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Bio / Présentation
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => updateField('bio', e.target.value)}
                  placeholder="Mon parcours, mes atouts, mes ambitions…"
                  rows={4}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    resize: 'none',
                  }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Liens vidéos (YouTube / TikTok / Vimeo)
                </label>
                <input
                  value={formData.postes_sec}
                  onChange={(e) => updateField('postes_sec', e.target.value)}
                  placeholder="https://youtube.com/watch?v=…"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div
                className="flex flex-col items-center justify-center py-10 cursor-pointer"
                style={{ border: '1px dashed rgba(255,255,255,0.12)' }}
              >
                <span
                  className="text-white/20 text-xs uppercase tracking-widest"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Photo de profil — JPG, PNG max 5 Mo
                </span>
              </div>
            </div>
          )}

          {/* STEP 2: Agent details */}
          {step === 2 && role === 'professional' && (
            <div className="space-y-4">
              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Numéro de licence (FIFA / Fédération)
                </label>
                <input
                  value={formData.licence}
                  onChange={(e) => updateField('licence', e.target.value)}
                  placeholder="FIFA-2024-XXXXX"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Nom de l'agence
                </label>
                <input
                  value={formData.agence}
                  onChange={(e) => updateField('agence', e.target.value)}
                  placeholder="Elite Sports Management"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Pays couverts
                </label>
                <input
                  value={formData.pays}
                  onChange={(e) => updateField('pays', e.target.value)}
                  placeholder="France, Belgique, Sénégal…"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div
                className="p-4 flex items-start gap-3"
                style={{
                  background: 'rgba(227,27,35,0.06)',
                  border: '1px solid rgba(227,27,35,0.2)',
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E31B23"
                  strokeWidth="2"
                  className="flex-shrink-0 mt-0.5"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p
                  className="text-white/35 text-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Tout contact direct vers un athlète de moins de 18 ans est bloqué, quelle que
                  soit votre licence. Les échanges doivent passer par le club ou le tuteur légal.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: Club details */}
          {step === 2 && role === 'organization' && (
            <div className="space-y-4">
              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Nom officiel
                </label>
                <input
                  value={formData.nom_club}
                  onChange={(e) => updateField('nom_club', e.target.value)}
                  placeholder="ASC Jaraaf"
                  className={inputStyle}
                  style={{ border: '1px solid #004020', fontFamily: 'var(--font-body)' }}
                />
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Division
                </label>
                <select
                  value={formData.division_club}
                  onChange={(e) => updateField('division_club', e.target.value)}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Choisir</option>
                  {DIVISIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Catégorie
                </label>
                <select
                  value={formData.categorie}
                  onChange={(e) => updateField('categorie', e.target.value)}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">Choisir</option>
                  <option value="Senior">Senior</option>
                  <option value="U23">U23</option>
                  <option value="U19">U19</option>
                  <option value="U17">U17</option>
                  <option value="U15">U15</option>
                  <option value="Féminin">Féminin</option>
                </select>
              </div>

              <div>
                <label className={labelStyle} style={{ fontFamily: 'var(--font-body)' }}>
                  Besoins de recrutement
                </label>
                <textarea
                  value={formData.besoins}
                  onChange={(e) => updateField('besoins', e.target.value)}
                  placeholder="Nous recherchons un avant-centre de 18-22 ans…"
                  rows={4}
                  className={inputStyle}
                  style={{
                    border: '1px solid #004020',
                    fontFamily: 'var(--font-body)',
                    resize: 'none',
                  }}
                />
              </div>
            </div>
          )}

          <button
            onClick={handleNextOrSubmit}
            className="w-full mt-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-all"
            style={{
              background: '#59C749',
              color: 'white',
              fontFamily: 'var(--font-body)',
            }}
          >
            {step < maxSteps ? 'Continuer →' : 'Créer mon profil ✓'}
          </button>
        </div>

        <p
          className="text-center text-white/20 text-xs mt-5"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Déjà inscrit ?{' '}
          <Link
            to="/connexion"
            className="text-white/50 hover:text-white cursor-pointer transition-colors"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
};
