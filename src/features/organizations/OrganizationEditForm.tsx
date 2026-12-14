import React, { useState } from 'react';
import { Organization, OrganizationType } from '../../types/organization';
import { REGIONS_LIST } from '../../data/regions';

interface OrganizationEditFormProps {
  organization: Organization;
  onSave: (updated: Partial<Organization>) => void;
}

export const OrganizationEditForm: React.FC<OrganizationEditFormProps> = ({
  organization,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    nom: organization.nom,
    type: organization.type,
    sport: organization.sport,
    ville: organization.ville,
    region: organization.region,
    anneeCreation: organization.anneeCreation,
    description: organization.description,
    mission: organization.mission,
    categoriesAge: organization.categoriesAge,
    contactEmail: organization.contact.email,
    contactTelephone: organization.contact.telephone,
    contactAdresse: organization.contact.adresse,
    siteWeb: organization.contact.siteWeb || '',
    instagram: organization.contact.reseauxSociaux?.instagram || '',
    facebook: organization.contact.reseauxSociaux?.facebook || '',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      nom: formData.nom,
      type: formData.type as OrganizationType,
      sport: formData.sport,
      ville: formData.ville,
      region: formData.region,
      anneeCreation: Number(formData.anneeCreation),
      description: formData.description,
      mission: formData.mission,
      categoriesAge: formData.categoriesAge,
      contact: {
        email: formData.contactEmail,
        telephone: formData.contactTelephone,
        adresse: formData.contactAdresse,
        siteWeb: formData.siteWeb,
        reseauxSociaux: {
          instagram: formData.instagram,
          facebook: formData.facebook,
        },
      },
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const labelStyle = 'block text-[9px] font-bold uppercase tracking-widest mb-1.5 text-white/40';
  const inputStyle =
    'w-full px-4 py-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-all placeholder-white/20';

  return (
    <form onSubmit={handleSubmit} className="p-8 bg-[#071A11] border border-[#004020] space-y-8">
      <div className="flex items-center justify-between border-b border-[#004020] pb-5">
        <div>
          <h2
            className="text-white font-bold text-xl uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Profil & Identité Publique
          </h2>
          <p className="text-white/40 text-xs mt-1" style={{ fontFamily: 'var(--font-body)' }}>
            Ces informations sont visibles publiquement sur votre vitrine club / académie.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 bg-[#59C749]/20 text-[#59C749] border border-[#59C749]/50 text-xs font-bold uppercase tracking-wider">
            ✓ Informations mises à jour
          </div>
        )}
      </div>

      {/* Identité de base */}
      <div className="space-y-4">
        <h3 className="text-white text-xs font-bold uppercase tracking-wider text-[#59C749]">
          1. Informations Générales
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>Nom officiel de la structure</label>
            <input
              type="text"
              required
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Type d'entité</label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value as OrganizationType })
              }
              className={`${inputStyle} cursor-pointer`}
            >
              <option value="Académie">Académie</option>
              <option value="Club professionnel">Club professionnel</option>
              <option value="Centre de formation">Centre de formation</option>
              <option value="École de football">École de football</option>
              <option value="Fédération / Ligue">Fédération / Ligue</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelStyle}>Sport principal</label>
            <input
              type="text"
              required
              value={formData.sport}
              onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Région</label>
            <select
              value={formData.region}
              onChange={(e) => setFormData({ ...formData, region: e.target.value })}
              className={`${inputStyle} cursor-pointer`}
            >
              {REGIONS_LIST.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelStyle}>Ville</label>
            <input
              type="text"
              required
              value={formData.ville}
              onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
              className={inputStyle}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>Année de fondation</label>
            <input
              type="number"
              value={formData.anneeCreation}
              onChange={(e) =>
                setFormData({ ...formData, anneeCreation: Number(e.target.value) })
              }
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Tranches d'âge accueillies</label>
            <input
              type="text"
              placeholder="Ex : 12 à 20 ans"
              value={formData.categoriesAge}
              onChange={(e) => setFormData({ ...formData, categoriesAge: e.target.value })}
              className={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* Projet & Philosophie */}
      <div className="space-y-4 pt-4 border-t border-[#004020]">
        <h3 className="text-white text-xs font-bold uppercase tracking-wider text-[#59C749]">
          2. Projet Sportif & Philosophie
        </h3>

        <div>
          <label className={labelStyle}>Présentation & Philosophie</label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className={`${inputStyle} resize-none`}
          />
        </div>

        <div>
          <label className={labelStyle}>Mission institutionnelle</label>
          <textarea
            rows={3}
            value={formData.mission}
            onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
            className={`${inputStyle} resize-none`}
          />
        </div>
      </div>

      {/* Contacts Professionnels */}
      <div className="space-y-4 pt-4 border-t border-[#004020]">
        <h3 className="text-white text-xs font-bold uppercase tracking-wider text-[#59C749]">
          3. Coordonnées Officielles
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>Email officiel</label>
            <input
              type="email"
              required
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Téléphone administratif</label>
            <input
              type="tel"
              value={formData.contactTelephone}
              onChange={(e) => setFormData({ ...formData, contactTelephone: e.target.value })}
              className={inputStyle}
            />
          </div>
        </div>

        <div>
          <label className={labelStyle}>Adresse physique du siège / complexe</label>
          <input
            type="text"
            value={formData.contactAdresse}
            onChange={(e) => setFormData({ ...formData, contactAdresse: e.target.value })}
            className={inputStyle}
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelStyle}>Site web officiel</label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.siteWeb}
              onChange={(e) => setFormData({ ...formData, siteWeb: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Instagram</label>
            <input
              type="text"
              placeholder="@votreclub"
              value={formData.instagram}
              onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Facebook</label>
            <input
              type="text"
              placeholder="Nom de la page"
              value={formData.facebook}
              onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
              className={inputStyle}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-[#004020]">
        <button
          type="submit"
          className="px-8 py-3.5 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer transition-all shadow-lg"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Enregistrer les modifications
        </button>
      </div>
    </form>
  );
};
