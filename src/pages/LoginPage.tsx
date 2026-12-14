import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/user';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('talent');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    if (selectedRole === 'organization') {
      navigate('/dashboard/structure');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div
      className="min-h-screen pt-32 pb-20 px-5 flex items-start justify-center"
      style={{ background: '#002D1B' }}
    >
      <div className="w-full max-w-md">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px" style={{ background: '#59C749' }} />
            <span
              className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Connexion
            </span>
          </div>
          <h2
            className="text-white uppercase"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            Accéder à mon espace
          </h2>
        </div>

        <div
          className="p-8"
          style={{ background: '#071A11', border: '1px solid #004020' }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-[9px] font-bold uppercase tracking-widest mb-1.5 text-white/35"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Type de compte (Mode Démo)
              </label>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {(
                  [
                    ['talent', 'Athlète'],
                    ['professional', 'Agent'],
                    ['organization', 'Club'],
                  ] as const
                ).map(([r, label]) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setSelectedRole(r)}
                    className="py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all"
                    style={{
                      fontFamily: 'var(--font-body)',
                      background:
                        selectedRole === r ? 'rgba(89,199,73,0.15)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${selectedRole === r ? '#59C749' : '#004020'}`,
                      color: selectedRole === r ? '#59C749' : 'rgba(255,255,255,0.45)',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                className="block text-[9px] font-bold uppercase tracking-widest mb-1.5 text-white/35"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ton@email.com"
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
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#071A11] text-white text-xs outline-none transition-all placeholder-white/20"
                style={{
                  border: '1px solid #004020',
                  fontFamily: 'var(--font-body)',
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
              style={{
                background: '#59C749',
                color: 'white',
                fontFamily: 'var(--font-body)',
              }}
            >
              Se connecter
            </button>
          </form>

          <p
            className="text-center text-white/20 text-xs mt-5"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Pas encore inscrit ?{' '}
            <Link
              to="/inscription"
              className="text-white/50 hover:text-white cursor-pointer transition-colors"
            >
              Créer un profil
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
