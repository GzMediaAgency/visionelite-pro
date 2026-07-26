import type { BeforeAfterCase } from "@/data/presets/shared-types";

/**
 * data/presets/kine/before-after.ts
 * Cas de comparaison Avant/Après (démonstration — la rééducation se prête
 * moins à un rendu visuel direct que d'autres spécialités ; ces images
 * illustrent le cadre de soin, à remplacer par de vrais témoignages de
 * progression si le cabinet le souhaite).
 */
export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: "reeducation-post-operatoire",
    label: "Rééducation post-opératoire",
    beforeImage: "https://images.unsplash.com/photo-1540205895360-4ad4cffb3aa8?auto=format&fit=crop&w=1200&h=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?auto=format&fit=crop&w=1200&h=800&q=80",
  },
];
