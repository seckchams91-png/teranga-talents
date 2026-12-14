import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Organization } from "../../types/organization";
import { Opportunity, OpportunityType } from "../../types/opportunity";
import {
  CandidateApplication,
  ApplicationStatus,
} from "../../types/application";
import { Shortlist as ShortlistType } from "../../types/shortlist";
import { OpportunityCard } from "../opportunities/OpportunityCard";
import { OpportunityStatusBadge } from "../opportunities/OpportunityStatusBadge";
import { OpportunityTypeBadge } from "../opportunities/OpportunityTypeBadge";
import { ApplicationList } from "../applications/ApplicationList";
import { Shortlist } from "../shortlists/Shortlist";
import { OrganizationEditForm } from "./OrganizationEditForm";
import { OrganizationVerification } from "./OrganizationVerification";
import { REGIONS_LIST } from "../../data/regions";
import { POSITIONS } from "../../data/sports";
import { generateSlug } from "../../utils/helpers";

interface OrganizationDashboardProps {
  organization: Organization;
  opportunities: Opportunity[];
  applications: CandidateApplication[];
  shortlists: ShortlistType[];
  onUpdateOrganization: (updated: Partial<Organization>) => void;
  onPublishOpportunity: (
    oppData: Omit<Opportunity, "id" | "structure" | "verified" | "demo">,
  ) => Opportunity;
  onUpdateOpportunityStatus: (
    oppId: number,
    status: Opportunity["statut"],
  ) => void;
  onDuplicateOpportunity: (oppId: number) => void;
  onUpdateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  onUpdateApplicationNotes: (appId: string, notes: string) => void;
  onCreateShortlist: (
    nom: string,
    description: string,
    couleur?: string,
  ) => ShortlistType;
  onToggleTalentInShortlist: (shortlistId: string, talentId: number) => void;
  onRemoveShortlist: (shortlistId: string) => void;
}

export const OrganizationDashboard: React.FC<OrganizationDashboardProps> = ({
  organization,
  opportunities,
  applications,
  shortlists,
  onUpdateOrganization,
  onPublishOpportunity,
  onUpdateOpportunityStatus,
  onDuplicateOpportunity,
  onUpdateApplicationStatus,
  onUpdateApplicationNotes,
  onCreateShortlist,
  onToggleTalentInShortlist,
  onRemoveShortlist,
}) => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState<
    | "overview"
    | "profile"
    | "opportunities"
    | "publish"
    | "applications"
    | "shortlists"
    | "search"
    | "messages"
    | "verification"
  >("overview");

  // State for 5-step publish form
  const [publishStep, setPublishStep] = useState(1);
  const [publishForm, setPublishForm] = useState({
    type: "Détection" as OpportunityType,
    titre: "",
    sport: organization.sport || "Football",
    region: organization.region || "Thiès",
    ville: organization.ville || "Thiès",
    date: "",
    dateLimite: "",
    age: "16–18 ans",
    niveau: "Régional / National",
    places: 20,
    postes: [] as string[],
    description: "",
    conditions: [
      "Profil sportif complété",
      "Au moins une vidéo publiée",
      "Pièce d’identité requise",
    ],
  });

  const [newCond, setNewCond] = useState("");
  const [publishSuccessMessage, setPublishSuccessMessage] = useState(false);

  // Metrics
  const activeOpportunitiesCount = opportunities.filter(
    (o) => o.statut === "Ouverte",
  ).length;
  const newApplicationsCount = applications.filter(
    (a) => a.statut === "Nouvelle",
  ).length;
  const totalTalentsInShortlists = new Set(
    shortlists.flatMap((s) => s.talentIds),
  ).size;

  const handleFinishPublish = () => {
    onPublishOpportunity({
      type: publishForm.type,
      titre:
        publishForm.titre ||
        `Détection ${publishForm.sport} — ${publishForm.age}`,
      sport: publishForm.sport,
      region: publishForm.region,
      ville: publishForm.ville,
      date: publishForm.date || "Prochainement",
      dateLimite: publishForm.dateLimite,
      age: publishForm.age,
      niveau: publishForm.niveau,
      places: Number(publishForm.places) || null,
      statut: "Ouverte",
      postes:
        publishForm.postes.length > 0 ? publishForm.postes : ["Tous postes"],
      description:
        publishForm.description ||
        `Opportunité de détection organisée par ${organization.nom} à ${publishForm.ville}.`,
      conditions: publishForm.conditions,
    });

    setPublishSuccessMessage(true);
    setTimeout(() => {
      setPublishSuccessMessage(false);
      setPublishStep(1);
      setActiveNav("opportunities");
    }, 1500);
  };

  const navItems: Array<{
    id: typeof activeNav;
    label: string;
    badge?: number;
  }> = [
    { id: "overview", label: "Vue d'ensemble" },
    { id: "applications", label: "Candidatures", badge: newApplicationsCount },
    {
      id: "opportunities",
      label: "Mes Opportunités",
      badge: activeOpportunitiesCount,
    },
    { id: "publish", label: "+ Publier une opportunité" },
    {
      id: "shortlists",
      label: "Talents Sauvegardés & Shortlists",
      badge: totalTalentsInShortlists,
    },
    { id: "search", label: "Recherche Talents" },
    { id: "profile", label: "Profil de la structure" },
    { id: "verification", label: "Vérification" },
    { id: "messages", label: "Messagerie" },
  ];

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8"
      style={{ background: "#002D1B" }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="p-6 bg-[#071A11] border border-[#004020] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#004020] border border-[#59C749] p-0.5 flex-shrink-0">
              <img
                src={organization.logo}
                alt={organization.nom}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#59C749]">
                Espace Professionnel Recruteur
              </div>
              <h1
                className="text-white uppercase text-2xl font-black"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {organization.nom}
              </h1>
              <div className="text-white/40 text-xs">
                {organization.ville} · {organization.sport} ·{" "}
                {organization.type}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/structure/${organization.slug}`)}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/70 hover:text-white border border-[#004020] hover:border-white/30 bg-[#002D1B] transition-all cursor-pointer"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Vitrine Publique ↗
            </button>
            <button
              onClick={() => {
                setPublishStep(1);
                setActiveNav("publish");
              }}
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#59C749] hover:bg-[#4eb53f] text-white transition-all cursor-pointer shadow-md"
              style={{ fontFamily: "var(--font-body)" }}
            >
              + Publier une détection
            </button>
          </div>
        </div>

        {/* Dashboard Main Grid: Sidebar on Desktop + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 bg-[#071A11] border border-[#004020] p-2 space-y-1">
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveNav(item.id)}
                    className={`w-full p-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all flex items-center justify-between ${
                      isActive
                        ? "bg-[#004020] text-white border-l-4 border-[#59C749]"
                        : "text-white/40 hover:text-white hover:bg-white/5"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <span>{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                          item.id === "publish"
                            ? "bg-[#59C749] text-white"
                            : isActive
                              ? "bg-[#59C749] text-white"
                              : "bg-white/10 text-white/70"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Workspace Area */}
          <section
            className="lg:col-span-9 min-w-0"
            aria-label="Gestion de la structure"
          >
            {/* 1. VUE D'ENSEMBLE */}
            {activeNav === "overview" && (
              <div className="space-y-8">
                {/* 4 Metric Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: "Opportunités actives",
                      val: activeOpportunitiesCount,
                      sub: "Détections & recrutements ouverts",
                      color: "#59C749",
                    },
                    {
                      label: "Candidatures reçues",
                      val: applications.length,
                      sub: `${newApplicationsCount} nouvelle(s) à étudier`,
                      color: "#3b82f6",
                    },
                    {
                      label: "Talents en shortlist",
                      val: totalTalentsInShortlists,
                      sub: "Profils sous observation",
                      color: "#f59e0b",
                    },
                    {
                      label: "Profils consultés",
                      val: 142,
                      sub: "Sur les 30 derniers jours",
                      color: "white",
                    },
                  ].map((metric, i) => (
                    <div
                      key={i}
                      className="p-5 bg-[#071A11] border border-[#004020] space-y-2"
                    >
                      <div
                        className="text-3xl font-black leading-none"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: metric.color,
                        }}
                      >
                        {metric.val}
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                        {metric.label}
                      </div>
                      <div className="text-[10px] text-white/30 truncate">
                        {metric.sub}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick actions row */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => setActiveNav("applications")}
                    className="p-5 bg-[#071A11] border border-[#004020] hover:border-[#59C749] text-left cursor-pointer transition-all group"
                  >
                    <div className="text-xl mb-2">📥</div>
                    <div className="text-white font-bold text-sm uppercase group-hover:text-[#59C749]">
                      Gérer les candidatures
                    </div>
                    <div className="text-white/40 text-xs mt-1">
                      Consulter les dossiers reçus et mettre à jour les statuts.
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setPublishStep(1);
                      setActiveNav("publish");
                    }}
                    className="p-5 bg-[#071A11] border border-[#004020] hover:border-[#59C749] text-left cursor-pointer transition-all group"
                  >
                    <div className="text-xl mb-2">📢</div>
                    <div className="text-white font-bold text-sm uppercase group-hover:text-[#59C749]">
                      Publier une opportunité
                    </div>
                    <div className="text-white/40 text-xs mt-1">
                      Lancer une détection ou un recrutement ciblé.
                    </div>
                  </button>

                  <button
                    onClick={() => setActiveNav("shortlists")}
                    className="p-5 bg-[#071A11] border border-[#004020] hover:border-[#59C749] text-left cursor-pointer transition-all group"
                  >
                    <div className="text-xl mb-2">📑</div>
                    <div className="text-white font-bold text-sm uppercase group-hover:text-[#59C749]">
                      Organiser mes shortlists
                    </div>
                    <div className="text-white/40 text-xs mt-1">
                      Classer les pépites et annoter des remarques privées.
                    </div>
                  </button>
                </div>

                {/* Recent applications teaser */}
                <div className="p-6 bg-[#071A11] border border-[#004020] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-white font-bold text-sm uppercase"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Dernières candidatures reçues
                    </h3>
                    <button
                      onClick={() => setActiveNav("applications")}
                      className="text-xs text-[#59C749] hover:text-white uppercase font-semibold"
                    >
                      Voir tout ({applications.length}) →
                    </button>
                  </div>

                  <div className="divide-y divide-[#004020]">
                    {applications.slice(0, 3).map((app) => (
                      <div
                        key={app.id}
                        className="py-3 flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 px-2"
                        onClick={() => setActiveNav("applications")}
                      >
                        <div className="text-xs">
                          <span className="text-white font-bold">
                            Candidature #{app.id}
                          </span>
                          <span className="text-white/40 ml-2">
                            reçue le{" "}
                            {new Date(app.dateSoumission).toLocaleDateString(
                              "fr-FR",
                            )}
                          </span>
                        </div>
                        <span className="text-xs font-semibold px-2 py-0.5 bg-[#002D1B] border border-[#004020] text-white/70">
                          {app.statut}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. CANDIDATURES */}
            {activeNav === "applications" && (
              <ApplicationList
                applications={applications}
                opportunities={opportunities}
                shortlists={shortlists}
                onUpdateStatus={onUpdateApplicationStatus}
                onUpdateNotes={onUpdateApplicationNotes}
                onToggleShortlist={onToggleTalentInShortlist}
                onCreateShortlist={onCreateShortlist}
              />
            )}

            {/* 3. MES OPPORTUNITÉS */}
            {activeNav === "opportunities" && (
              <div className="space-y-6">
                <div className="p-6 bg-[#071A11] border border-[#004020] flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2
                      className="text-white font-bold text-xl uppercase"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Mes Opportunités Publiées ({opportunities.length})
                    </h2>
                    <p className="text-white/40 text-xs mt-1">
                      Gérez vos annonces de détections, stages et recrutements
                      en cours.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setPublishStep(1);
                      setActiveNav("publish");
                    }}
                    className="px-5 py-2.5 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer"
                  >
                    + Nouvelle opportunité
                  </button>
                </div>

                <div className="space-y-4">
                  {opportunities.map((opp) => {
                    const oppApps = applications.filter(
                      (a) => a.opportunityId === opp.id,
                    );
                    return (
                      <div
                        key={opp.id}
                        className="p-5 bg-[#071A11] border border-[#004020] flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <OpportunityTypeBadge type={opp.type} />
                            <OpportunityStatusBadge statut={opp.statut} />
                            {opp.demo && (
                              <span className="text-[9px] px-2 py-0.5 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 uppercase font-bold tracking-wider">
                                OPPORTUNITÉ DE DÉMONSTRATION
                              </span>
                            )}
                          </div>
                          <h3
                            className="text-white font-bold text-base"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {opp.titre}
                          </h3>
                          <div className="text-white/40 text-xs flex items-center gap-3 flex-wrap">
                            <span>
                              📍 {opp.ville} ({opp.region})
                            </span>
                            <span>·</span>
                            <span>📅 {opp.date}</span>
                            {opp.dateLimite && (
                              <>
                                <span>·</span>
                                <span>Clôture : {opp.dateLimite}</span>
                              </>
                            )}
                            <span>·</span>
                            <span className="text-[#59C749] font-semibold">
                              📥 {oppApps.length} candidature
                              {oppApps.length > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>

                        {/* Actions bar */}
                        <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-white/5 flex-wrap">
                          <button
                            onClick={() =>
                              navigate(
                                `/opportunites/${generateSlug(opp.id, opp.titre)}`,
                              )
                            }
                            className="px-3 py-1.5 text-xs text-white/60 hover:text-white border border-[#004020] hover:border-white/20 uppercase"
                          >
                            Voir la fiche
                          </button>
                          <button
                            onClick={() => onDuplicateOpportunity(opp.id)}
                            className="px-3 py-1.5 text-xs text-white/60 hover:text-white border border-[#004020] hover:border-white/20 uppercase"
                          >
                            Dupliquer
                          </button>
                          {opp.statut !== "Terminée" ? (
                            <button
                              onClick={() =>
                                onUpdateOpportunityStatus(opp.id, "Terminée")
                              }
                              className="px-3 py-1.5 text-xs text-red-400 hover:text-red-300 border border-red-900/40 uppercase"
                            >
                              Clôturer
                            </button>
                          ) : (
                            <button
                              onClick={() =>
                                onUpdateOpportunityStatus(opp.id, "Ouverte")
                              }
                              className="px-3 py-1.5 text-xs text-[#59C749] hover:text-white border border-[#59C749]/50 uppercase"
                            >
                              Rouvrir
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. PUBLIER UNE OPPORTUNITÉ (Multi-step wizard) */}
            {activeNav === "publish" && (
              <div className="p-8 bg-[#071A11] border border-[#004020] space-y-8">
                {/* Wizard Steps Header */}
                <div className="border-b border-[#004020] pb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#59C749]">
                      Création d'opportunité
                    </span>
                    <span className="text-[9px] px-2 py-0.5 bg-[#59C749]/20 text-[#59C749] uppercase font-bold tracking-widest">
                      OPPORTUNITÉ DE DÉMONSTRATION
                    </span>
                  </div>

                  <h2
                    className="text-white font-bold text-2xl uppercase mb-4"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Publier une Détection ou un Recrutement
                  </h2>

                  {/* Progress Indicator */}
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      "1. Général",
                      "2. Profil",
                      "3. Conditions",
                      "4. Détails",
                      "5. Aperçu",
                    ].map((stepName, i) => (
                      <div
                        key={i}
                        className={`text-center py-2 text-[10px] font-bold uppercase tracking-wider border-b-2 transition-all ${
                          publishStep === i + 1
                            ? "text-[#59C749] border-[#59C749]"
                            : publishStep > i + 1
                              ? "text-white/60 border-white/20"
                              : "text-white/20 border-transparent"
                        }`}
                      >
                        {stepName}
                      </div>
                    ))}
                  </div>
                </div>

                {publishSuccessMessage ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#59C749]/20 flex items-center justify-center text-3xl mx-auto text-[#59C749]">
                      ✓
                    </div>
                    <h3
                      className="text-white font-bold text-2xl uppercase"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Opportunité Publiée avec Succès
                    </h3>
                    <p className="text-white/40 text-xs">
                      Votre détection a été enregistrée en mode démonstration et
                      est disponible sur la plateforme.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* ÉTAPE 1: Informations Générales */}
                    {publishStep === 1 && (
                      <div className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Type d'opportunité
                            </label>
                            <select
                              value={publishForm.type}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  type: e.target.value as OpportunityType,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none cursor-pointer"
                            >
                              <option value="Détection">Détection</option>
                              <option value="Essai">Essai</option>
                              <option value="Recrutement">Recrutement</option>
                              <option value="Stage">Stage</option>
                              <option value="Tournoi">Tournoi</option>
                              <option value="Camp">Camp</option>
                              <option value="Programme">Programme</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Titre de l'opportunité
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Ex : Détection U17 — Avant-centres & Ailiers"
                              value={publishForm.titre}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  titre: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749]"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Sport
                            </label>
                            <input
                              type="text"
                              value={publishForm.sport}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  sport: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Région
                            </label>
                            <select
                              value={publishForm.region}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  region: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none cursor-pointer"
                            >
                              {REGIONS_LIST.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Ville
                            </label>
                            <input
                              type="text"
                              value={publishForm.ville}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  ville: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Date de l'événement / Début
                            </label>
                            <input
                              type="text"
                              placeholder="Ex : 15 novembre 2026"
                              value={publishForm.date}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  date: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Date limite de candidature
                            </label>
                            <input
                              type="text"
                              placeholder="Ex : 10 novembre 2026"
                              value={publishForm.dateLimite}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  dateLimite: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ÉTAPE 2: Profil Recherché */}
                    {publishStep === 2 && (
                      <div className="space-y-5">
                        <div className="grid sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Tranche d'âge
                            </label>
                            <input
                              type="text"
                              placeholder="Ex : 16–17 ans, U18, Seniors"
                              value={publishForm.age}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  age: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Niveau exigé
                            </label>
                            <select
                              value={publishForm.niveau}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  niveau: e.target.value,
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none cursor-pointer"
                            >
                              <option value="Tous niveaux">Tous niveaux</option>
                              <option value="Amateur / Navétanes">
                                Amateur / Navétanes
                              </option>
                              <option value="Académie / Formation">
                                Académie / Formation
                              </option>
                              <option value="Division régionale">
                                Division régionale
                              </option>
                              <option value="National 1 / Ligue 2">
                                National 1 / Ligue 2
                              </option>
                              <option value="Ligue 1 / Pro">
                                Ligue 1 / Pro
                              </option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                              Nombre de places ouvertes
                            </label>
                            <input
                              type="number"
                              value={publishForm.places}
                              onChange={(e) =>
                                setPublishForm({
                                  ...publishForm,
                                  places: Number(e.target.value),
                                })
                              }
                              className="w-full p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">
                            Postes ciblés (sélection multiple)
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {POSITIONS.map((pos) => {
                              const isSelected =
                                publishForm.postes.includes(pos);
                              return (
                                <button
                                  type="button"
                                  key={pos}
                                  onClick={() => {
                                    setPublishForm({
                                      ...publishForm,
                                      postes: isSelected
                                        ? publishForm.postes.filter(
                                            (p) => p !== pos,
                                          )
                                        : [...publishForm.postes, pos],
                                    });
                                  }}
                                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider cursor-pointer border transition-all ${
                                    isSelected
                                      ? "bg-[#59C749] text-white border-[#59C749]"
                                      : "bg-[#002D1B] text-white/40 border-[#004020] hover:text-white"
                                  }`}
                                >
                                  {pos}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ÉTAPE 3: Conditions */}
                    {publishStep === 3 && (
                      <div className="space-y-5">
                        <div className="space-y-2">
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
                            Conditions requises pour postuler
                          </label>
                          <div className="space-y-2">
                            {publishForm.conditions.map((cond, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between p-3 bg-[#002D1B] border border-[#004020] text-xs text-white/80"
                              >
                                <span className="flex items-center gap-2">
                                  <span className="text-[#59C749]">✓</span>{" "}
                                  {cond}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPublishForm({
                                      ...publishForm,
                                      conditions: publishForm.conditions.filter(
                                        (_, i) => i !== idx,
                                      ),
                                    })
                                  }
                                  className="text-white/25 hover:text-red-400"
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>

                          <div className="flex gap-2 pt-2">
                            <input
                              type="text"
                              placeholder="Ajouter une condition spécifique (ex : Licence à jour)…"
                              value={newCond}
                              onChange={(e) => setNewCond(e.target.value)}
                              className="flex-1 p-3 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (newCond.trim()) {
                                  setPublishForm({
                                    ...publishForm,
                                    conditions: [
                                      ...publishForm.conditions,
                                      newCond.trim(),
                                    ],
                                  });
                                  setNewCond("");
                                }
                              }}
                              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                            >
                              Ajouter
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ÉTAPE 4: Description */}
                    {publishStep === 4 && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5">
                            Description détaillée & Déroulement
                          </label>
                          <textarea
                            rows={6}
                            placeholder="Décrivez les objectifs de la détection, le programme de la journée, les critères d'évaluation physique et tactique…"
                            value={publishForm.description}
                            onChange={(e) =>
                              setPublishForm({
                                ...publishForm,
                                description: e.target.value,
                              })
                            }
                            className="w-full p-4 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none resize-none focus:border-[#59C749]"
                          />
                        </div>
                      </div>
                    )}

                    {/* ÉTAPE 5: Aperçu */}
                    {publishStep === 5 && (
                      <div className="space-y-6">
                        <div className="p-4 bg-[#002D1B] border border-[#59C749]/40 flex items-center justify-between">
                          <span className="text-xs text-white font-semibold">
                            Aperçu de la carte générée pour les sportifs :
                          </span>
                          <span className="text-[9px] px-2 py-0.5 bg-[#59C749]/20 text-[#59C749] uppercase font-bold tracking-widest">
                            OPPORTUNITÉ DE DÉMONSTRATION
                          </span>
                        </div>

                        <div className="max-w-sm mx-auto">
                          <OpportunityCard
                            opp={{
                              id: 9999,
                              type: publishForm.type,
                              titre:
                                publishForm.titre ||
                                `Détection ${publishForm.sport} — ${publishForm.age}`,
                              structure: organization.nom,
                              verified: organization.verified,
                              sport: publishForm.sport,
                              ville: publishForm.ville,
                              region: publishForm.region,
                              date: publishForm.date || "Prochainement",
                              dateLimite: publishForm.dateLimite,
                              age: publishForm.age,
                              niveau: publishForm.niveau,
                              places: Number(publishForm.places) || null,
                              statut: "Ouverte",
                              postes: publishForm.postes,
                              description: publishForm.description,
                              conditions: publishForm.conditions,
                              demo: true,
                            }}
                            onClick={() => {}}
                          />
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6 border-t border-[#004020]">
                      <button
                        type="button"
                        onClick={() => {
                          if (publishStep > 1) setPublishStep((s) => s - 1);
                          else setActiveNav("opportunities");
                        }}
                        className="px-6 py-3 text-xs text-white/40 hover:text-white border border-[#004020] uppercase font-semibold cursor-pointer"
                      >
                        {publishStep === 1 ? "Annuler" : "← Étape précédente"}
                      </button>

                      {publishStep < 5 ? (
                        <button
                          type="button"
                          onClick={() => setPublishStep((s) => s + 1)}
                          className="px-8 py-3 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer"
                        >
                          Continuer →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleFinishPublish}
                          className="px-8 py-3 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer shadow-xl"
                        >
                          Confirmer & Publier l'opportunité ✓
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* 5. TALENTS SAUVEGARDÉS & SHORTLISTS */}
            {activeNav === "shortlists" && (
              <Shortlist
                shortlists={shortlists}
                onCreateShortlist={onCreateShortlist}
                onToggleTalent={onToggleTalentInShortlist}
                onRemoveShortlist={onRemoveShortlist}
              />
            )}

            {/* 6. RECHERCHE TALENTS (Raccourci vers /talents) */}
            {activeNav === "search" && (
              <div className="p-12 text-center bg-[#071A11] border border-[#004020] space-y-4">
                <div className="text-4xl">🔍</div>
                <h3
                  className="text-white font-bold text-2xl uppercase"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Moteur de Découverte des Talents
                </h3>
                <p className="text-white/40 text-sm max-w-lg mx-auto">
                  Accédez directement au vivier complet des sportifs sénégalais
                  : filtres par poste, région, niveau, vidéos et statistiques
                  vérifiées.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => navigate("/talents")}
                    className="px-8 py-3.5 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-widest cursor-pointer"
                  >
                    Accéder au moteur de découverte →
                  </button>
                </div>
              </div>
            )}

            {/* 7. PROFIL DE LA STRUCTURE */}
            {activeNav === "profile" && (
              <OrganizationEditForm
                organization={organization}
                onSave={onUpdateOrganization}
              />
            )}

            {/* 8. VÉRIFICATION */}
            {activeNav === "verification" && (
              <OrganizationVerification organization={organization} />
            )}

            {/* 9. MESSAGERIE */}
            {activeNav === "messages" && (
              <div className="p-12 text-center bg-[#071A11] border border-[#004020] space-y-4">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-2xl mx-auto">
                  💬
                </div>
                <h3
                  className="text-white font-bold text-xl uppercase"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Messagerie Professionnelle
                </h3>
                <p className="text-white/40 text-xs max-w-md mx-auto leading-relaxed">
                  La messagerie professionnelle sera activée dans une prochaine
                  étape.
                  <br />
                  Elle intégrera les protocoles stricts de protection des
                  mineurs et l'encadrement des convocations d'essais en
                  conformité avec les règlements sportifs.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
