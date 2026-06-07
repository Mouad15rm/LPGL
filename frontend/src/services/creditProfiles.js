export const PROFILE_IDS = {
  particulier: "particulier",
  entreprise: "entreprise",
  professionLiberale: "professionLiberale",
};

export const creditProfiles = {
  [PROFILE_IDS.particulier]: {
    id: PROFILE_IDS.particulier,
    navLabel: "Particuliers",
    tabLabel: "Particuliers",
 
    eyebrow: "Simulation particulier",
    description:
      "Estimez votre financement en quelques secondes avec des paramètres adaptés aux besoins personnels.",
    simulatorPath: "/",
    requestPath: "/demande-particulier",
    images: ["/Particulier1.png", "/Particulier2.png", "/Particulier3.png"],
    creditTypes: ["Crédit Personnel", "Crédit Auto", "Crédit Immobilier"],
    categories: ["Salarié", "Fonctionnaire", "Retraité", "Indépendant"],
    amount: {
      min: 5000,
      max: 800000,
      step: 1000,
      defaultValue: 50000,
    },
    duration: {
      min: 6,
      max: 300,
      step: 6,
      defaultValue: 60,
    },
      items: [
      { image: "/fast.png", text: "Réponse rapide en ligne" },
      { image: "/secure.png", text: "Données sécurisées" },
      { image: "/support.png", text: "Support 7j/7" },
    ],
  },
  [PROFILE_IDS.entreprise]: {
    id: PROFILE_IDS.entreprise,
    navLabel: "Entreprises",
    tabLabel: "Entreprises",
  
    eyebrow: "Simulation entreprise",
    description:
      "Structurez vos besoins de trésorerie, d'investissement ou d'équipement avec des limites dédiées aux sociétés.",
    simulatorPath: "/entreprises",
    requestPath: "/demande-entreprise",
    images: ["/Entreprise4.png", "/Entreprise5.png", "/Entreprise6.png"],
    creditTypes: [
      "Investissement",
      "Équipement",
      "Trésorerie",
      "Leasing professionnel",
    ],
    categories: ["Commerce", "Industrie", "Services", "Agriculture", "BTP"],
    amount: {
      min: 50000,
      max: 5000000,
      step: 10000,
      defaultValue: 250000,
    },
    duration: {
      min: 12,
      max: 120,
      step: 6,
      defaultValue: 48,
    },
         items: [
      { image: "/fast.png", text: "Réponse rapide en ligne" },
      { image: "/secure.png", text: "Données sécurisées" },
      { image: "/support.png", text: "Support 7j/7" },
    ],
  },
  [PROFILE_IDS.professionLiberale]: {
    id: PROFILE_IDS.professionLiberale,
    navLabel: "Professions libérales",
    tabLabel: "Professionnels",
   
    eyebrow: "Simulation professionnel indépendant",
    description:
      "Financez votre installation, votre matériel ou votre cycle d'activité avec un parcours pensé pour les professions libérales.",
    simulatorPath: "/professions-liberales",
    requestPath: "/demande-profession-liberale",
    images: ["/ProfessionLiberale1.png", "/ProfessionLiberale2.png"],
    creditTypes: [
      "Crédit Installation",
      "Crédit Équipement",
      "Crédit Trésorerie",
      "Crédit Professionnel",
    ],
    categories: [
      "Médecin",
      "Dentiste",
      "Avocat",
      "Architecte",
      "Notaire",
      "Expert Comptable",
      "Pharmacien",
    ],
    amount: {
      min: 20000,
      max: 1500000,
      step: 5000,
      defaultValue: 120000,
    },
    duration: {
      min: 12,
      max: 180,
      step: 6,
      defaultValue: 60,
    },
         items: [
      { image: "/fast.png", text: "Réponse rapide en ligne" },
      { image: "/secure.png", text: "Données sécurisées" },
      { image: "/support.png", text: "Support 7j/7" },
    ],
  },
};

export const profileList = [
  creditProfiles[PROFILE_IDS.particulier],
  creditProfiles[PROFILE_IDS.professionLiberale],
  creditProfiles[PROFILE_IDS.entreprise],
];

export function getCreditProfile(profileId) {
  return creditProfiles[profileId];
}
