import type { Testimonial } from "@/data/presets/shared-types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Julie M.",
    initials: "JM",
    rating: 5,
    text: "Opérée du LASIK il y a 3 mois, je ne porte plus de lunettes depuis. L'équipe a pris le temps de répondre à toutes mes questions avant l'intervention.",
    service: "LASIK",
    date: "2026-05",
  },
  {
    id: "t2",
    name: "Karim T.",
    initials: "KT",
    rating: 5,
    text: "Chirurgie de la cataracte réalisée en ambulatoire, sans douleur. Le suivi post-opératoire a été particulièrement rassurant.",
    service: "Cataracte",
    date: "2026-04",
  },
  {
    id: "t3",
    name: "Hélène D.",
    initials: "HD",
    rating: 5,
    text: "Suivie pour un glaucome depuis 2 ans, j'apprécie la rigueur du suivi et les explications claires à chaque contrôle.",
    service: "Glaucome",
    date: "2026-06",
  },
  {
    id: "t4",
    name: "Nicolas P.",
    initials: "NP",
    rating: 4,
    text: "Technique SMILE réalisée en 20 minutes, récupération très rapide. Le centre est moderne et l'équipe très professionnelle.",
    service: "SMILE",
    date: "2026-03",
  },
  {
    id: "t5",
    name: "Camille R.",
    initials: "CR",
    rating: 5,
    text: "Prise en charge en urgence pour un corps étranger dans l'œil un dimanche — soulagée d'avoir trouvé un centre disponible aussi vite.",
    date: "2026-06",
  },
  {
    id: "t6",
    name: "Marc A.",
    initials: "MA",
    rating: 5,
    text: "Adaptation de lentilles pour kératocône, un vrai savoir-faire que je n'avais pas trouvé ailleurs.",
    date: "2026-02",
  },
];

export const aggregateRating = {
  ratingValue: 4.9,
  reviewCount: 214,
  bestRating: 5,
};
