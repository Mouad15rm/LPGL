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
    description: "Financement de vos projets d'études, de vacances, d'équipement ou d'imprévus de la vie.",
    simulatorPath: "/",
    requestPath: "/demande-particulier",
    images: ["/Particulier1.png", "/Particulier2.png", "/Particulier3.png"],
    creditTypes: ["Crédit Personnel", "Crédit Auto", "Crédit Immobilier"],
    categories: ["Salarié", "Fonctionnaire", "Retraité", "Indépendant"],
    amount: { min: 5000, max: 800000, step: 1000, defaultValue: 50000 },
    duration: { min: 6, max: 300, step: 6, defaultValue: 60 },
   
    engagement: {
      image: "/NotreEngagement.jpg",
      title: "Notre engagement : faciliter la réussite de vos projets",
      subtitle: "Chaque jour, de nombreuses personnes choisissent Jet Salaf pour les guider dans la réalisation de leurs projets tout en optimisant leur budget. Nous mettons tout en œuvre pour leur offrir une expérience simple, transparente et adaptée à leurs besoins financiers.",
      pillars: [
        { title: "Proposer", desc: "Nous vous offrons des solutions conçues pour améliorer votre quotidien, avec une gamme de produits financiers flexibles et accessibles." },
        { title: "Comparer", desc: "Votre sérénité financière est notre priorité. Nous comparons les meilleures offres du marché au Maroc pour vous proposer des solutions sur mesure." },
        { title: "Accompagner", desc: "Que ce soit via notre site web, par téléphone ou à travers nos conseillers, nous sommes à vos côtés à chaque étape." }
      ]
    },
    solutionsGrid: {
  title: "Réalisons ensemble vos projets de vie",
  subtitle: "Choisissez votre projet en toute sérénité avec des conditions fiables et avantageuses avec Jet Salaf.",
  cards: [
    {
      img: "/CreditConsommation.jpeg",
      title: "Crédit à la consommation",
      desc: "Financez vos achats, voyages, études et projets personnels avec des conditions avantageuses."
    },
    {
      img: "/CreditAuto.jpg",
      title: "Crédit automobile",
      desc: "Achetez votre véhicule neuf ou d'occasion grâce à une solution de financement flexible."
    },
    {
      img: "/CreditImmobilier.jpg",
      title: "Crédit immobilier",
      desc: "Réalisez votre projet immobilier avec un accompagnement personnalisé et des offres adaptées."
    },
    {
      img: "/FinancementParticipatif.png",
      title: "Financement participatif",
      desc: "Financez vos projets en toute sérénité grâce à des fonds adaptés et participatifs."
    },
    {
      img: "/RachatCredit.jpeg",
      title: "Rachat de Crédit",
      desc: "Optimisez vos finances avec simplicité en regroupant vos crédits en cours."
    },
    { 
      img: "/CreditElectromenager.jpeg", 
      title: "Crédit Électroménager",
       desc: "Équipez votre maison avec les derniers appareils." }

    
  ]
  
},
lifeSolutions: {
  title: "Des solutions adaptées à chaque étape de votre vie",
  subtitle:
    "Que ce soit pour financer vos envies, acheter votre maison ou optimiser vos finances, nous avons la solution qu'il vous faut.",
  items: [
    "Crédit à la consommation",
    "Crédit automobile",
    "Crédit immobilier",
    "Financement participatif",
    "Rachat de crédits"
  ]
},
    featuresBlock: {
      title: "Pourquoi choisir Jet Salaf ?",
      subtitle: "Un partenaire de confiance au Maroc pour des solutions financières avantageuses.",
      sideImage: "/PourquoiHappyTaux.jpg", // Garde le chemin de ton image intacte
      list: [
        { title: "Des taux Compétitifs", desc: "Bénéficiez des meilleures conditions du marché pour financer vos projets en toute sérénité." },
        { title: "Expertise Personnalisée", desc: "Un accompagnement sur mesure pour des solutions qui correspondent parfaitement à vos objectifs financiers." },
        { title: "Processus Simple et Efficace", desc: "Des démarches simplifiées pour un accès rapide et fluide à tous nos financements." }
      ]
    }
  },

  [PROFILE_IDS.professionLiberale]: {
    id: PROFILE_IDS.professionLiberale,
    navLabel: "Professions libérales",
    tabLabel: "Professionnels",
  
    eyebrow: "Simulation professionnel indépendant",
    description: "Avec Jet Salaf, accédez à des outils et suivis pour avancer sereinement dans vos démarches.",
    simulatorPath: "/professions-liberales",
    requestPath: "/demande-profession-liberale",
    images: ["/ProfessionLiberale1.png", "/ProfessionLiberale2.png"],
    creditTypes: ["Crédit Installation", "Crédit Équipement", "Crédit Trésorerie", "Crédit Professionnel"],
    categories: ["Médecin", "Dentiste", "Avocat", "Architecte", "Notaire", "Expert Comptable", "Pharmacien"],
    amount: { min: 20000, max: 1500000, step: 5000, defaultValue: 120000 },
    duration: { min: 12, max: 180, step: 6, defaultValue: 60 },
   
    solutionsGrid: {
      title: "Soutenez la croissance de votre profession libérale avec Jet Salaf",
      subtitle: "Des financements optimisés pour répondre aux besoins spécifiques des professions libérales et indépendantes.",
      cards: [
  {
    img: "/CreditConsommationPro.jpg",
    title: "Crédit à la consommation",
    desc: "Solutions de financement souples pour accompagner vos projets personnels avec une gestion optimisée."
  },
  {
    img: "/RachatCreditsPro.jpg",
    title: "Rachat de crédits",
    desc: "Optimisez vos charges professionnelles et personnelles en regroupant vos encours pour simplifier votre gestion."
  },
 
  {
    img: "/CreditExploitation.jpg",
    title: "Crédit d’exploitation",
    desc: "Renforcez votre trésorerie au quotidien pour garantir la fluidité et la pérennité de votre activité."
  },
  {
    img: "/Factoring.jpg",
    title: "Factoring",
    desc: "Mobilisez vos créances clients sans attendre l'échéance pour dynamiser vos liquidités immédiatement."
  },
  {
    img: "/CreditImmobilierPro.jpg",
    title: "Crédit d’Investissement Immobilier",
    desc: "Acquérez vos locaux professionnels avec des conditions de financement adaptées à votre capacité d'investissement."
  },
  {
    img: "/LeasingProo.jpg",
    title: "Leasing",
    desc: "Équipez votre cabinet ou bureau avec du matériel performant tout en préservant votre capital."
  }
]
    },
    featuresBlock: {
      title: "Avantages de nos solutions pour les Professions Libérales",
      subtitle: "Accédez à des financements sur mesure pour soutenir votre activité au quotidien.",
      sideImage: "/AvantagesPro.jpg",
      list: [
        { title: "Financements flexibles", desc: "Gérez votre besoin en fonds de roulement, votre équipement ou vos investissements professionnels." },
        { title: "Accompagnement d'experts", desc: "Une équipe dédiée pour vous orienter vers les leviers financiers adaptés à votre statut." },
        { title: "Transparence totale", desc: "Aucun frais caché, des grilles de remboursement claires adaptées à votre activité." }
      ]
    }
  },

  [PROFILE_IDS.entreprise]: {
    id: PROFILE_IDS.entreprise,
    navLabel: "Entreprises",
    tabLabel: "Entreprises",
    
    eyebrow: "Simulation entreprise",
    description: "Jet Salaf vous aide à financer vos projets et à gérer votre trésorerie efficacement.",
    simulatorPath: "/entreprises",
    requestPath: "/demande-entreprise",
    images: ["/Entreprise4.png", "/Entreprise5.png", "/Entreprise6.png"],
    creditTypes: ["Investissement", "Équipement", "Trésorerie", "Leasing professionnel"],
    categories: ["Commerce", "Indusrie", "Services", "Agriculture", "BTP"],
    amount: { min: 50000, max: 5000000, step: 10000, defaultValue: 250000 },
    duration: { min: 12, max: 120, step: 6, defaultValue: 48 },
  
    solutionsGrid: {
      title: "Des solutions sur mesure pour accompagner vos ambitions d'entreprise",
      subtitle: "Un accompagnementJet Salaf dédié pour une gestion performante de votre structure.",
      cards: [
  {
    img: "/CreditInvestissement.jpg",
    title: "Crédit d’investissement",
    desc: "Donnez les moyens à vos ambitions de croissance avec des financements structurants pour vos projets d'envergure."
  },
  {
    img: "/RachatCreditEntreprise.jpg",
    title: "Rachat de crédit",
    desc: "Restructurez vos dettes pour améliorer la santé financière et la solvabilité de votre structure."
  },
  {
    img: "/LeasingImmobilier.jpg",
    title: "Leasing Immobilier",
    desc: "Financez vos sites de production ou bureaux tout en optimisant votre bilan et votre fiscalité."
  },
  {
    img: "/LeasingMobilier.jpg",
    title: "Leasing Mobilier",
    desc: "Renouvelez votre parc machine ou matériel informatique avec une solution flexible et adaptée au cycle de vie de vos équipements."
  },
  {
    img: "/CreditExploitationEntreprise.jpg",
    title: "Crédit d’exploitation",
    desc: "Sécurisez votre besoin en fonds de roulement et anticipez les aléas du marché pour une gestion sereine."
  },
   {
    img: "/CreditAutoPro.jpg",
    title: "Crédit automobile",
    desc: "Bénéficiez d'un financement rapide pour l'acquisition de votre véhicule professionnel ou personnel."
  },
]
    },
    featuresBlock: {
      title: "Avantages de nos solutions pour les entreprises",
      subtitle: "Optimisez votre structure financière grâce à des outils performants Jet Salaf.",
      sideImage: "/AvantagesEntreprise.jpg",
      list: [
        { title: "Solutions de financement globales", desc: "Du crédit d'investissement au leasing, accédez à tous les outils nécessaires." },
        { title: "Expertise sectorielle dédiée", desc: "Échangez avec des chargés d'affaires qui comprennent les contraintes de votre secteur." },
        { title: "Rapidité d'exécution", desc: "Parcours d'analyse optimisé pour des déblocages de fonds en phase avec vos besoins opérationnels." }
      ]
    }
  }
};

export const profileList = [
  creditProfiles[PROFILE_IDS.particulier],
  creditProfiles[PROFILE_IDS.professionLiberale],
  creditProfiles[PROFILE_IDS.entreprise],
];

export function getCreditProfile(profileId) {
  return creditProfiles[profileId];
}