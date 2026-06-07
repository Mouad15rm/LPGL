import { creditProfiles, PROFILE_IDS } from "./creditProfiles";

const commonCreditFields = (profileId) => {
  const profile = creditProfiles[profileId];

  return [
    {
      kind: "select",
      label: "Type de Crédit",
      name: "typeCredit",
      options: profile.creditTypes,
      required: true,
    },
    {
      kind: "select",
      label: "Catégorie",
      name: "categorie",
      options: profile.categories,
      required: true,
    },
    {
      inputMode: "numeric",
      label: "Montant",
      name: "montant",
      required: true,
      type: "number",
    },
    {
      inputMode: "numeric",
      label: "Durée",
      name: "duree",
      required: true,
      type: "number",
    },
  ];
};

export const requestFormConfigs = {
  [PROFILE_IDS.particulier]: {
    profileId: PROFILE_IDS.particulier,
    title: "Demande de crédit particulier",
    description:
      "Complétez vos informations personnelles et financières pour préparer votre demande.",
    successTitle: "Demande particulier enregistrée",
    steps: [
      {
        title: "Informations personnelles",
        fields: [
          {
            kind: "select",
            label: "Civilité",
            name: "civilite",
            options: ["Monsieur", "Madame"],
            required: true,
          },
          { label: "Prénom", name: "prenom", required: true },
          { label: "Nom", name: "nom", required: true },
          { label: "Email", name: "email", required: true, type: "email" },
          {
            inputMode: "tel",
            label: "Téléphone",
            name: "telephone",
            required: true,
            type: "tel",
          },
          {
            kind: "select",
            label: "Situation familiale",
            name: "situationFamiliale",
            options: ["Célibataire", "Marié(e)", "Divorcé(e)", "Veuf/Veuve"],
            required: true,
          },
          {
            kind: "select",
            label: "Statut professionnel",
            name: "statutProfessionnel",
            options: ["Salarié", "Fonctionnaire", "Retraité", "Indépendant"],
            required: true,
          },
        ],
      },
      {
        title: "Informations sur le crédit",
        fields: [
          ...commonCreditFields(PROFILE_IDS.particulier),
          {
            inputMode: "decimal",
            label: "Revenu Mensuel",
            name: "revenuMensuel",
            required: true,
            type: "number",
          },
          {
            inputMode: "decimal",
            label: "Charges Mensuelles",
            name: "chargesMensuelles",
            required: true,
            type: "number",
          },
          { label: "Ville", name: "ville", required: true },
        ],
      },
    ],
  },
  [PROFILE_IDS.entreprise]: {
    profileId: PROFILE_IDS.entreprise,
    title: "Demande de crédit entreprise",
    description:
      "Renseignez l'identité de votre société et les paramètres de financement souhaités.",
    successTitle: "Demande entreprise enregistrée",
    steps: [
      {
        title: "Identification entreprise",
        fields: [
          { label: "Raison Sociale", name: "raisonSociale", required: true },
          {
            inputMode: "numeric",
            label: "ICE",
            name: "ice",
            required: true,
            type: "number",
          },
          { label: "RC", name: "rc", required: true },
          { label: "IF", name: "identifiantFiscal", required: true },
          {
            inputMode: "tel",
            label: "Téléphone",
            name: "telephone",
            required: true,
            type: "tel",
          },
          { label: "Email", name: "email", required: true, type: "email" },
          { label: "Adresse", name: "adresse", required: true },
        ],
      },
      {
        title: "Informations sur le crédit",
        fields: [
          ...commonCreditFields(PROFILE_IDS.entreprise),
          {
            inputMode: "decimal",
            label: "Chiffre d'affaires",
            name: "chiffreAffaires",
            required: true,
            type: "number",
          },
          {
            inputMode: "numeric",
            label: "Nombre Employés",
            name: "nombreEmployes",
            required: true,
            type: "number",
          },
          {
            inputMode: "numeric",
            label: "Ancienneté",
            name: "anciennete",
            required: true,
            type: "number",
          },
        ],
      },
    ],
  },
  [PROFILE_IDS.professionLiberale]: {
    profileId: PROFILE_IDS.professionLiberale,
    title: "Demande de crédit profession libérale",
    description:
      "Partagez votre profession et vos revenus pour constituer un dossier adapté à votre activité.",
    successTitle: "Demande profession libérale enregistrée",
    steps: [
      {
        title: "Informations professionnelles",
        fields: [
          { label: "Nom", name: "nom", required: true },
          { label: "Prénom", name: "prenom", required: true },
          {
            kind: "select",
            label: "Profession",
            name: "profession",
            options: creditProfiles[PROFILE_IDS.professionLiberale].categories,
            required: true,
          },
          {
            inputMode: "tel",
            label: "Téléphone",
            name: "telephone",
            required: true,
            type: "tel",
          },
          { label: "Email", name: "email", required: true, type: "email" },
        ],
      },
      {
        title: "Informations sur le crédit",
        fields: [
          ...commonCreditFields(PROFILE_IDS.professionLiberale),
          {
            inputMode: "decimal",
            label: "Revenus",
            name: "revenus",
            required: true,
            type: "number",
          },
          {
            inputMode: "numeric",
            label: "Ancienneté",
            name: "anciennete",
            required: true,
            type: "number",
          },
        ],
      },
    ],
  },
};

export function createInitialValues(config, routerState = {}) {
  return config.steps
    .flatMap((step) => step.fields)
    .reduce((values, field) => {
      values[field.name] = routerState[field.name] ?? "";
      return values;
    }, {});
}
