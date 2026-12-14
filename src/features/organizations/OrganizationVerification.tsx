import React, { useState } from 'react';
import { Organization } from '../../types/organization';

interface OrganizationVerificationProps {
  organization: Organization;
}

export const OrganizationVerification: React.FC<OrganizationVerificationProps> = ({
  organization,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-8 p-8 bg-[#071A11] border border-[#004020]">
      <div className="border-b border-[#004020] pb-5">
        <h2
          className="text-white font-bold text-xl uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Statut de Vérification & Conformité
        </h2>
        <p className="text-white/40 text-xs mt-1" style={{ fontFamily: 'var(--font-body)' }}>
          Assurez la crédibilité de vos offres auprès des sportifs, des académies partenaires et des familles.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-white/50">Statut actuel :</span>
            {organization.verified ? (
              <span className="px-3 py-1 bg-[#59C749]/20 text-[#59C749] border border-[#59C749]/50 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span>✓</span>
                <span>Structure Officiellement Vérifiée</span>
              </span>
            ) : (
              <span className="px-3 py-1 bg-white/10 text-white/60 border border-white/20 text-xs font-bold uppercase tracking-wider">
                Non vérifiée
              </span>
            )}
          </div>

          <p
            className="text-white/70 text-sm leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            La vérification permet d'améliorer la confiance des sportifs et des familles. Elle
            garantit que votre structure dispose d'une existence juridique légale (récépissé
            d'association, agrément ministériel ou affiliation fédérale) et qu'aucune demande
            financière illégitime ne sera effectuée lors des détections.
          </p>

          <div className="p-4 bg-[#002D1B] border border-[#004020] space-y-2">
            <div className="text-white font-bold text-xs uppercase tracking-wider text-[#59C749]">
              Avantages de la certification :
            </div>
            <ul className="text-white/60 text-xs space-y-1">
              <li>• Badge officiel vert affiché sur votre vitrine et chacune de vos opportunités</li>
              <li>• Priorité de mise en avant dans le moteur de recherche et les alertes sportifs</li>
              <li>• Droit de réception des candidatures directes des profils certifiés</li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-[#002D1B] border border-[#004020] text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#59C749]/20 flex items-center justify-center text-2xl text-[#59C749]">
            🛡️
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase">Demande d'audit</div>
            <div className="text-white/40 text-xs mt-1">Délai moyen de vérification : 48h</div>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="w-full py-3 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer transition-all shadow-md"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Demander la vérification
          </button>
        </div>
      </div>

      {/* Modal prototype */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md p-8 bg-[#071A11] border border-[#004020] text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto text-xl">
              ⚙️
            </div>
            <h3
              className="text-white font-bold text-lg uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Vérification de Structure
            </h3>
            <p className="text-white/60 text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              Fonction de vérification à connecter au backend.
              <br />
              Dans la version de production, vous déposerez votre récépissé légal ou licence fédérale
              pour validation par l'équipe de modération TERANGA TALENTS.
            </p>
            <button
              onClick={() => setModalOpen(false)}
              className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-all"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
