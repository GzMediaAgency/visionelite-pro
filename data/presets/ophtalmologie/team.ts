import type { TeamMember } from "@/data/presets/shared-types";

/**
 * data/presets/ophtalmologie/team.ts
 * Comme pour les autres presets : pas de photo associée à un faux nom
 * (voir la note dans data/presets/dentiste/team.ts) — avatars en
 * initiales, à remplacer par de vraies photos de l'équipe.
 */
export const team: TeamMember[] = [
  {
    slug: "dr-alexandre-moreau",
    name: "Dr Alexandre Moreau",
    role: "Ophtalmologue, chirurgien réfractif, fondateur",
    bio: "Formé à la chirurgie réfractive à l'hôpital des Quinze-Vingts, le Dr Moreau a fondé VisionElite Pro pour rendre la chirurgie de la vision accessible dans un cadre à la pointe de la technologie.",
    diplomas: [
      "Doctorat en Médecine, spécialisation Ophtalmologie — Université Paris Cité",
      "DU de Chirurgie Réfractive",
    ],
    specialties: ["LASIK", "SMILE", "Chirurgie de la cataracte"],
    initials: "AM",
  },
  {
    slug: "dr-sarah-benali",
    name: "Dr Sarah Benali",
    role: "Ophtalmologue, spécialiste rétine",
    bio: "Le Dr Benali s'est spécialisée dans le diagnostic et le traitement des pathologies rétiniennes, avec une expertise reconnue en imagerie OCT et en prise en charge de la DMLA.",
    diplomas: [
      "Doctorat en Médecine, spécialisation Ophtalmologie — Université de Lyon",
      "DU de Rétine Médicale et Chirurgicale",
    ],
    specialties: ["Rétine", "DMLA", "Rétinopathie diabétique"],
    initials: "SB",
  },
  {
    slug: "dr-thomas-lefevre",
    name: "Dr Thomas Lefèvre",
    role: "Ophtalmologue, spécialiste glaucome",
    bio: "Le Dr Lefèvre accompagne les patients atteints de glaucome sur le long terme, avec une approche centrée sur le suivi régulier et la prévention de la perte de vision.",
    diplomas: [
      "Doctorat en Médecine, spécialisation Ophtalmologie — Université de Bordeaux",
      "DU de Glaucomatologie",
    ],
    specialties: ["Glaucome", "Pression intraoculaire", "Champ visuel"],
    initials: "TL",
  },
];
