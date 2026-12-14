import { Organization } from "../types/organization";
import { ProfessionalProfile } from "../types/professional";
import { EcosystemActor } from "../types/ecosystem";
import { CandidateApplication } from "../types/application";
import { Shortlist } from "../types/shortlist";
import {
  createOrgLogoSvg,
  createFacilitySvg,
  createHeroBackgroundSvg,
} from "../utils/mediaGenerators";

export const ORGANIZATIONS: Organization[] = [
  {
    id: 1,
    slug: "academie-teranga-demo",
    nom: "Académie Teranga Démo",
    type: "Académie",
    sport: "Football",
    ville: "Thiès",
    region: "Thiès",
    logo: createOrgLogoSvg("Académie Teranga Démo", "#004020"),
    coverImage: createHeroBackgroundSvg(),
    verified: true,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeCreation: 2018,
    description:
      "Centre d'excellence et de formation dédié à l'éclosion des jeunes talents sportifs sénégalais. Notre méthode allie perfectionnement technico-tactique de haut niveau, suivi scolaire rigoureux et préparation athlétique moderne.",
    mission:
      "Détecter, former et propulser les jeunes footballeurs vers le professionnalisme en leur garantissant un encadrement éthique et sécurisé.",
    historique:
      "Fondée en 2018 à Thiès, l'académie a formé plus de 120 jeunes athlètes dont plusieurs évoluent aujourd'hui dans les championnats nationaux et sélections de jeunes.",
    disciplines: ["Football"],
    categoriesAge: "12 à 20 ans",
    infrastructures: [
      {
        id: "f1",
        nom: "Terrain principal en gazon synthétique",
        type: "Terrain de match",
        description:
          "Pelouse synthétique grand format, éclairage nocturne LED 500 lux.",
        caracteristiques: [
          "Gazon synthétique",
          "Éclairage nocturne",
          "Tribune 500 places",
        ],
        photo: createFacilitySvg(
          "Terrain Principal Synthétique",
          "Pelouse grand format 105 x 68 m",
        ),
      },
      {
        id: "f2",
        nom: "Terrain d’entraînement & zone technique",
        type: "Entraînement",
        description:
          "Espace dédié aux ateliers réduits, séances spécifiques attaquants et gardiens.",
        caracteristiques: [
          "Surface hybride",
          "Filets pare-ballons",
          "Matériel GPS",
        ],
        photo: createFacilitySvg(
          "Zone Technique Spécifique",
          "Surface hybride & Ateliers tactiques",
        ),
      },
      {
        id: "f3",
        nom: "Salle de musculation & réathlétisation",
        type: "Préparation physique",
        description:
          "Équipements de force, bancs de développé, matériel proprioceptif et cardio-training.",
        caracteristiques: [
          "Poids libres",
          "Presses isocinétiques",
          "Rameurs & Wattbikes",
        ],
        photo: createFacilitySvg(
          "Pôle Athlétique & Récupération",
          "Plateau musculation 180 m²",
        ),
      },
      {
        id: "f4",
        nom: "Centre médical & salle de kinésithérapie",
        type: "Santé & Soins",
        description:
          "Présence permanente d’un kinésithérapeute du sport et suivi biomédical régulier.",
        caracteristiques: [
          "Table de massage",
          "Bain cryogénique",
          "Suivi nutritionnel",
        ],
        photo: createFacilitySvg(
          "Pôle Médical & Récupération",
          "Suivi biométrique & Soins sportifs",
        ),
      },
      {
        id: "f5",
        nom: "Internat & pôle socio-éducatif",
        type: "Hébergement & Études",
        description:
          "Capacité d’accueil de 40 pensionnaires avec salles de classe et études surveillées.",
        caracteristiques: [
          "Chambres doubles",
          "Salles de cours multimédia",
          "Restauration diététique",
        ],
        photo: createFacilitySvg(
          "Internat & Scolarité",
          "40 lits & Salles d’études connectées",
        ),
      },
    ],
    equipes: [
      {
        id: "t-u13",
        categorie: "U13",
        entraineur: "Cheikh Ndiaye",
        niveau: "Régional Excellence",
        competition: "Championnat régional de Thiès",
        effectif: 22,
      },
      {
        id: "t-u15",
        categorie: "U15",
        entraineur: "Moussa Sall",
        niveau: "Élite Jeunes",
        competition: "Ligue nationale des U15",
        effectif: 24,
      },
      {
        id: "t-u17",
        categorie: "U17",
        entraineur: "Abdoulaye Seck",
        niveau: "National Espoirs",
        competition: "Championnat National U17",
        effectif: 26,
      },
      {
        id: "t-u20",
        categorie: "U20",
        entraineur: "Pape Oumar Fall",
        niveau: "Division Régionale 1",
        competition: "Championnat Régional & Coupe",
        effectif: 25,
      },
      {
        id: "t-seniors",
        categorie: "Senior",
        entraineur: "Amadou Sow",
        niveau: "National 2",
        competition: "National 2 Sénégal",
        effectif: 28,
      },
    ],
    contact: {
      email: "contact@academie-teranga-demo.sn",
      telephone: "+221 33 951 00 00",
      adresse: "Route de Khombole, Quartier Dixième, Thiès, Sénégal",
      siteWeb: "https://academie-teranga-demo.sn",
      reseauxSociaux: {
        instagram: "@academie_teranga_demo",
        facebook: "AcademieTerangaDemo",
        youtube: "TerangaAcademyOfficial",
      },
    },
  },
  {
    id: 2,
    slug: "centre-sportif-thies-demo",
    nom: "Centre Sportif Thiès Démo",
    type: "Centre de formation",
    sport: "Football",
    ville: "Thiès",
    region: "Thiès",
    logo: createOrgLogoSvg("Centre Sportif Thiès Démo", "#002D1B"),
    coverImage: createHeroBackgroundSvg(),
    verified: true,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeCreation: 2016,
    description:
      "Centre d’entraînement et de formation axé sur le développement athlétique et technique des jeunes joueurs de la région de Thiès.",
    mission:
      "Offrir un parcours sportif rigoureux et un encadrement éducatif adapté aux jeunes espoirs.",
    disciplines: ["Football"],
    categoriesAge: "14 à 20 ans",
    infrastructures: [
      {
        id: "cst-1",
        nom: "Terrain d’entraînement gazonné",
        type: "Terrain principal",
        description:
          "Pelouse naturelle entretenue pour les séances quotidiennes et oppositions.",
        caracteristiques: ["Pelouse naturelle", "Dimensions réglementaires"],
      },
      {
        id: "cst-2",
        nom: "Pôle athlétique & musculation",
        type: "Préparation physique",
        description:
          "Espace musculation fonctionnelle et matériel de renforcement.",
        caracteristiques: ["Haltères & barres", "Vélos spinning"],
      },
    ],
    equipes: [
      {
        id: "cst-u17",
        categorie: "U17",
        entraineur: "Alioune Fall",
        niveau: "Élite Jeunes",
        competition: "Championnat National U17",
        effectif: 25,
      },
      {
        id: "cst-senior",
        categorie: "Senior",
        entraineur: "Djiby Fall",
        niveau: "Division Régionale",
        competition: "Ligue Régionale de Thiès",
        effectif: 26,
      },
    ],
    contact: {
      email: "contact@centre-sportif-thies-demo.sn",
      telephone: "+221 33 952 11 22",
      adresse: "Quartier Cité Senghor, Thiès, Sénégal",
    },
  },
  {
    id: 3,
    slug: "club-dakar-demo",
    nom: "Club Dakar Démo",
    type: "Club professionnel",
    sport: "Football",
    ville: "Dakar",
    region: "Dakar",
    logo: createOrgLogoSvg("Club Dakar Démo", "#003318"),
    coverImage: createHeroBackgroundSvg(),
    verified: true,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeCreation: 2012,
    description:
      "Club omnisports de la capitale sénégalaise, engagé dans la promotion de l’excellence sportive et la compétition régionale et nationale.",
    mission:
      "Représenter Dakar dans les compétitions majeures et former la relève sportive locale.",
    disciplines: ["Football"],
    categoriesAge: "15 à 23 ans",
    infrastructures: [
      {
        id: "cdd-1",
        nom: "Stade Municipal Dakar Démo",
        type: "Terrain de compétition",
        description:
          "Pelouse synthétique de dernière génération pour matchs officiels.",
        caracteristiques: ["Tribune 800 places", "Éclairage nocturne"],
      },
    ],
    equipes: [
      {
        id: "cdd-u19",
        categorie: "U19",
        entraineur: "Babacar Ndiaye",
        niveau: "National 1 Jeunes",
        competition: "Championnat National U19",
        effectif: 24,
      },
      {
        id: "cdd-pro",
        categorie: "Senior",
        entraineur: "Malick Diouf",
        niveau: "Ligue 2",
        competition: "Ligue 2 Sénégal",
        effectif: 28,
      },
    ],
    contact: {
      email: "contact@club-dakar-demo.sn",
      telephone: "+221 33 824 55 66",
      adresse: "Zone de captage, Dakar, Sénégal",
    },
  },
  {
    id: 4,
    slug: "academie-saint-louis-demo",
    nom: "Académie Saint-Louis Démo",
    type: "Académie",
    sport: "Basketball",
    ville: "Saint-Louis",
    region: "Saint-Louis",
    logo: createOrgLogoSvg("Académie Saint-Louis Démo", "#004020"),
    coverImage: createHeroBackgroundSvg(),
    verified: false,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeCreation: 2021,
    description:
      "Académie pionnière du Nord dédiée à la formation tactique et athlétique des futurs talents du basketball sénégalais.",
    mission:
      "Développer les fondamentaux du basket et accompagner la réussite scolaire des jeunes talents.",
    disciplines: ["Basketball"],
    categoriesAge: "13 à 19 ans",
    infrastructures: [
      {
        id: "asl-1",
        nom: "Gymnase couvert Ndiolofène",
        type: "Terrain couvert",
        description:
          "Terrain de basket aux normes avec paniers ajustables et vestiaires.",
        caracteristiques: [
          "Parquet sportif",
          "Tableau d’affichage électronique",
        ],
      },
    ],
    equipes: [
      {
        id: "asl-u16",
        categorie: "U16",
        entraineur: "Fatou Bintou Sy",
        niveau: "Ligue Régionale",
        competition: "Championnat Jeunes Saint-Louis",
        effectif: 18,
      },
      {
        id: "asl-u18",
        categorie: "U18",
        entraineur: "Mamadou Gueye",
        niveau: "National Espoirs",
        competition: "Coupe du Sénégal U18",
        effectif: 16,
      },
    ],
    contact: {
      email: "contact@academie-saint-louis-demo.sn",
      telephone: "+221 33 961 88 99",
      adresse: "Quartier Ndiolofène, Saint-Louis, Sénégal",
    },
  },
  {
    id: 5,
    slug: "complexe-sportif-kaolack-demo",
    nom: "Complexe Sportif Kaolack Démo",
    type: "Complexe sportif",
    sport: "Football",
    ville: "Kaolack",
    region: "Kaolack",
    logo: createOrgLogoSvg("Complexe Sportif Kaolack Démo", "#071A11"),
    coverImage: createHeroBackgroundSvg(),
    verified: false,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeCreation: 2019,
    description:
      "Plateforme multisports et centre d’accueil pour détections, stages intensifs et tournois régionaux au cœur du bassin arachidier.",
    mission:
      "Dynamiser l’accès aux infrastructures sportives modernes dans la région de Kaolack.",
    disciplines: ["Football", "Athlétisme"],
    categoriesAge: "12 à 22 ans",
    infrastructures: [
      {
        id: "csk-1",
        nom: "Terrain central synthétique",
        type: "Terrain multisport",
        description:
          "Aire de jeu synthétique polyvalente avec piste d’athlétisme 4 couloirs.",
        caracteristiques: ["Piste d’athlétisme", "Vestiaires collectifs"],
      },
    ],
    equipes: [
      {
        id: "csk-u17",
        categorie: "U17",
        entraineur: "Samba Diaw",
        niveau: "Régional",
        competition: "Ligue de Kaolack",
        effectif: 22,
      },
    ],
    contact: {
      email: "contact@complexe-kaolack-demo.sn",
      telephone: "+221 33 941 33 44",
      adresse: "Route de Gossas, Kaolack, Sénégal",
    },
  },
  {
    id: 8,
    slug: "tournois-espoirs-senegal-demo",
    nom: "Tournois Espoirs Sénégal Démo",
    type: "Organisateur d’événements",
    sport: "Football",
    ville: "Saint-Louis",
    region: "Saint-Louis",
    logo: createOrgLogoSvg("Tournois Espoirs Démo", "#004020"),
    coverImage: createHeroBackgroundSvg(),
    verified: true,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeCreation: 2019,
    description:
      "Organisation de tournois de détection, rassemblements inter-régions et coupes de jeunes pour révéler les talents cachés du Sénégal.",
    mission:
      "Créer des vitrines compétitives d’envergure pour connecter jeunes sportifs et recruteurs.",
    disciplines: ["Football"],
    categoriesAge: "14 à 20 ans",
    infrastructures: [],
    equipes: [],
    contact: {
      email: "contact@tournois-espoirs-demo.sn",
      telephone: "+221 33 962 00 11",
      adresse: "Quartier Léona, Saint-Louis, Sénégal",
    },
  },
];

export const PROFESSIONALS: ProfessionalProfile[] = [
  {
    id: 101,
    slug: "coach-amadou-sall-demo",
    nom: "Sall",
    prenom: "Amadou",
    type: "Coach",
    actorKind: "professional",
    sport: "Football",
    ville: "Dakar",
    region: "Dakar",
    logo: createOrgLogoSvg("Coach Amadou Sall", "#005B32"),
    coverImage: createHeroBackgroundSvg(),
    verified: true,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeExperience: 8,
    anneeCreation: 2017,
    description:
      "Préparation athlétique individualisée, réathlétisation après blessure et perfectionnement technico-tactique pour sportifs de haut niveau.",
    bio: "Ancien préparateur physique de ligue régionale, spécialisé dans l’explosivité et le suivi biométrique des jeunes footballeurs.",
    specialites: ["Vitesse & Explosivité", "Réathlétisation", "Suivi GPS"],
    disciplines: ["Football", "Athlétisme"],
    categoriesAge: "15 à 25 ans",
    contact: {
      email: "amadou.sall.coach.demo@gmail.com",
      telephone: "+221 77 500 12 34",
      adresse: "Almadies, Dakar, Sénégal",
    },
  },
  {
    id: 102,
    slug: "agence-scouting-senegal-demo",
    nom: "Scouting Sénégal Démo",
    type: "Scout",
    actorKind: "professional",
    sport: "Football",
    ville: "Dakar",
    region: "Dakar",
    logo: createOrgLogoSvg("Scouting Sénégal", "#002D1B"),
    coverImage: createHeroBackgroundSvg(),
    verified: false,
    demo: true,
    source: "Structure fictive du prototype",
    verificationStatus: "demo",
    anneeExperience: 5,
    anneeCreation: 2020,
    description:
      "Cabinet d’analyse vidéo et de détection de talents pour clubs nationaux et internationaux en Afrique de l’Ouest.",
    bio: "Réseau indépendant de scouting couvrant les championnats navétanes et ligues régionales du Sénégal.",
    specialites: ["Analyse vidéo", "Rapports statistiques", "Recrutement U20"],
    disciplines: ["Football"],
    categoriesAge: "15 à 21 ans",
    contact: {
      email: "scouting.senegal.demo@gmail.com",
      telephone: "+221 77 620 44 55",
      adresse: "Mermoz, Dakar, Sénégal",
    },
  },
];

export const ECOSYSTEM_ACTORS: EcosystemActor[] = [
  ...ORGANIZATIONS,
  ...PROFESSIONALS,
];

export const INITIAL_APPLICATIONS: CandidateApplication[] = [
  {
    id: "app-1",
    opportunityId: 1, // Détection U17 — Avant-centres & Ailiers (Académie Teranga Démo)
    talentId: 1, // Mamadou Diop (17 ans, Avant-centre, ASC Jaraaf, mineur)
    dateSoumission: "2026-10-02",
    statut: "Présélectionnée",
    messageCandidat:
      "Très motivé à l’idée d’intégrer l’Académie Teranga. J’ai inscrit 22 buts cette saison en U17 et souhaite continuer ma progression dans un cadre d’excellence.",
    notesInternes:
      "Profil athlétique impressionnant, grosse vitesse d’exécution vue sur la vidéo 1. Priorité pour le test physique.",
    shortlistIds: ["sl-attaquants", "sl-u17"],
  },
  {
    id: "app-2",
    opportunityId: 1,
    talentId: 3, // Ibrahima Ba (16 ans, Milieu relayeur, Dakar Sacré-Cœur, mineur)
    dateSoumission: "2026-10-03",
    statut: "À étudier",
    messageCandidat:
      "Je postule pour la détection afin de faire valoir mes qualités de projection et de vision du jeu.",
    notesInternes:
      "Bon volume de jeu, vérifier si repositionnable en faux ailier.",
    shortlistIds: ["sl-observer"],
  },
  {
    id: "app-3",
    opportunityId: 1,
    talentId: 4, // Awa Sène (17 ans, Attaquante / Ailière, Kaolack FC, mineure)
    dateSoumission: "2026-10-04",
    statut: "Nouvelle",
    messageCandidat:
      "Sélectionnée régionale à Kaolack, prête pour le stage à Thiès.",
    notesInternes: "Très bonne finition pied gauche.",
    shortlistIds: ["sl-attaquants"],
  },
];

export const INITIAL_SHORTLISTS: Shortlist[] = [
  {
    id: "sl-attaquants",
    nom: "Attaquants prometteurs",
    description: "Buteurs et ailiers vifs repérés pour la saison 2026/2027",
    talentIds: [1, 4],
    dateCreation: "2026-09-15",
    couleur: "#59C749",
  },
  {
    id: "sl-u17",
    nom: "Présélectionnés U17",
    description: "Talents nés en 2009-2010 pour le stage de perfectionnement",
    talentIds: [1, 3],
    dateCreation: "2026-09-20",
    couleur: "#3b82f6",
  },
  {
    id: "sl-observer",
    nom: "À observer lors du tournoi",
    description: "Profils à suivre en match officiel avant convocation",
    talentIds: [2, 3],
    dateCreation: "2026-09-28",
    couleur: "#f59e0b",
  },
];
