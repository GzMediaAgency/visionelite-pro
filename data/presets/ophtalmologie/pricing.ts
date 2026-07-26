import type { PricingCategory } from "@/data/presets/shared-types";

/**
 * data/presets/ophtalmologie/pricing.ts
 * Tarifs indicatifs — un devis personnalisé est systématiquement remis
 * après le bilan préopératoire.
 */
export const pricingCategories: PricingCategory[] = [
  {
    category: "Examens & bilans",
    description: "Consultations et bilans de dépistage, pris en charge selon les tarifs conventionnés.",
    items: [
      { label: "Consultation ophtalmologique", priceFrom: 30, unit: "€" },
      { label: "Bilan préopératoire chirurgie réfractive", priceFrom: 150, unit: "€" },
      { label: "Imagerie OCT (rétine)", priceFrom: 60, unit: "€" },
    ],
  },
  {
    category: "Chirurgie réfractive",
    description: "Tarif par œil — non remboursé par l'Assurance Maladie, devis systématique après bilan.",
    items: [
      { label: "LASIK", priceFrom: 1500, unit: "€" },
      { label: "PKR", priceFrom: 1300, unit: "€" },
      { label: "SMILE", priceFrom: 1800, unit: "€" },
    ],
  },
  {
    category: "Cataracte",
    description: "Chirurgie prise en charge par l'Assurance Maladie ; dépassement pour les implants premium.",
    items: [
      { label: "Chirurgie avec implant simple", priceFrom: 0, unit: "€", note: "Prise en charge Sécurité sociale" },
      { label: "Implant multifocal ou torique (dépassement)", priceFrom: 400, unit: "€" },
    ],
  },
  {
    category: "Lentilles & équipements",
    description: "Adaptation et suivi de lentilles de contact.",
    items: [
      { label: "Adaptation de lentilles standard", priceFrom: 70, unit: "€" },
      { label: "Adaptation lentilles spécifiques (kératocône)", priceFrom: 150, unit: "€" },
    ],
  },
];
