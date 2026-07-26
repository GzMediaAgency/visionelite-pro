import type { ProcessStep } from "@/data/presets/shared-types";

/**
 * data/presets/ophtalmologie/process.ts
 * "Déroulement" — parcours patient en 5 étapes.
 */
export const processSteps: ProcessStep[] = [
  { step: 1, title: "Prise de rendez-vous", description: "Réservation en ligne via Doctolib, par téléphone ou WhatsApp, en quelques secondes." },
  { step: 2, title: "Bilan d'éligibilité", description: "Examen complet de la cornée, de la réfraction et de la santé oculaire pour déterminer les options possibles." },
  { step: 3, title: "Devis & plan de traitement", description: "Un plan détaillé et transparent, sans surprise, avant toute intervention." },
  { step: 4, title: "Intervention", description: "Prise en charge par un chirurgien spécialisé, dans un plateau technique de pointe." },
  { step: 5, title: "Suivi post-opératoire", description: "Contrôles rapprochés pour sécuriser votre récupération et la stabilité du résultat." },
];
