import type { ProcessStep } from "@/data/presets/shared-types";

/**
 * data/presets/kine/process.ts
 * "Déroulement" — parcours patient en 5 étapes.
 */
export const processSteps: ProcessStep[] = [
  { step: 1, title: "Prise de rendez-vous", description: "Réservation en ligne via Doctolib, par téléphone ou WhatsApp, en quelques secondes." },
  { step: 2, title: "Bilan kinésithérapique", description: "Évaluation complète de votre mobilité, de la douleur et de vos objectifs de rééducation." },
  { step: 3, title: "Plan de soins personnalisé", description: "Un protocole adapté à votre pathologie, coordonné avec votre médecin ou chirurgien si besoin." },
  { step: 4, title: "Séances de rééducation", description: "Accompagnement actif à chaque séance, dans un cabinet équipé pour votre récupération." },
  { step: 5, title: "Suivi de la progression", description: "Bilans réguliers pour ajuster le protocole et sécuriser votre retour à l'activité." },
];
