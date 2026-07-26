import type { BeforeAfterCase } from "@/data/presets/shared-types";

/**
 * data/presets/ophtalmologie/before-after.ts
 * "Vision floue avant / vision nette après" — images de démonstration.
 */
export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: "lasik",
    label: "Avant / Après LASIK",
    beforeImage: "https://images.unsplash.com/photo-1576210117723-cd06449a467d?auto=format&fit=crop&w=1200&h=800&q=80&blur=200",
    afterImage: "https://images.unsplash.com/photo-1617049483020-bf5a76956409?auto=format&fit=crop&w=1200&h=800&q=80",
  },
  {
    id: "cataracte",
    label: "Avant / Après cataracte",
    beforeImage: "https://images.unsplash.com/photo-1679496124676-fa7cc1724585?auto=format&fit=crop&w=1200&h=800&q=80&blur=200",
    afterImage: "https://images.unsplash.com/photo-1632054227742-67e0e23595b0?auto=format&fit=crop&w=1200&h=800&q=80",
  },
];
