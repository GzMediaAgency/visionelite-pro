import type { Service } from "@/features/services/types";

/**
 * data/presets/ophtalmologie/services.ts
 * Soins du centre d'ophtalmologie VisionElite Pro. Images Unsplash
 * vérifiées (photos libres de droits, non "Unsplash+").
 */
export const services: Service[] = [
  {
    slug: "lasik",
    name: "Chirurgie LASIK",
    shortDescription: "Corrigez votre vue en une séance, sans lunettes ni lentilles.",
    description:
      "Le LASIK remodèle la cornée au laser pour corriger myopie, hypermétropie et astigmatisme. Une intervention rapide, indolore et éprouvée, avec un retour à la vision nette dès le lendemain pour la majorité des patients.",
    icon: "ScanEye",
    image: {
      src: "https://images.unsplash.com/photo-1679496124676-fa7cc1724585?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Équipement de chirurgie laser ophtalmologique",
      width: 1600,
      height: 1067,
    },
    href: "/soins/lasik",
    highlights: [
      "Intervention en ambulatoire, moins de 15 minutes par œil",
      "Technologie laser de dernière génération",
      "Bilan d'éligibilité complet avant intervention",
    ],
    featured: true,
  },
  {
    slug: "pkr",
    name: "PKR (photokératectomie)",
    shortDescription: "Une alternative de surface pour les cornées plus fines.",
    description:
      "La PKR traite la surface de la cornée sans découpe de volet, une option recommandée pour les patients dont l'épaisseur cornéenne ne permet pas le LASIK. Récupération légèrement plus longue, résultats tout aussi durables.",
    icon: "Focus",
    image: {
      src: "https://images.unsplash.com/photo-1576210117723-cd06449a467d?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Examen ophtalmologique de la vue",
      width: 1600,
      height: 1067,
    },
    href: "/soins/pkr",
    highlights: [
      "Adaptée aux cornées fines ou irrégulières",
      "Aucune découpe de volet cornéen",
      "Suivi rapproché durant la cicatrisation",
    ],
  },
  {
    slug: "smile",
    name: "SMILE",
    shortDescription: "La technique la plus récente, mini-invasive.",
    description:
      "SMILE (Small Incision Lenticule Extraction) corrige la myopie par une micro-incision de 2mm, sans volet cornéen. Une technique de pointe qui préserve davantage la biomécanique de l'œil.",
    icon: "Sparkles",
    image: {
      src: "https://images.unsplash.com/photo-1617049483020-bf5a76956409?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Gros plan sur un œil, technologie de correction visuelle",
      width: 1600,
      height: 1067,
    },
    href: "/soins/smile",
    highlights: [
      "Micro-incision de 2mm seulement",
      "Cornée biomécaniquement plus stable",
      "Récupération rapide, sensations post-opératoires réduites",
    ],
    featured: true,
  },
  {
    slug: "cataracte",
    name: "Chirurgie de la cataracte",
    shortDescription: "Retrouvez une vision claire, avec un implant sur mesure.",
    description:
      "Remplacement du cristallin opacifié par un implant intraoculaire personnalisé selon votre vue et votre mode de vie. Une des chirurgies les plus pratiquées et les plus fiables en ophtalmologie.",
    icon: "Aperture",
    image: {
      src: "https://images.unsplash.com/photo-1632054227742-67e0e23595b0?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Microscope de précision utilisé en chirurgie ophtalmologique",
      width: 1600,
      height: 1067,
    },
    href: "/soins/cataracte",
    highlights: [
      "Choix de l'implant adapté à votre vision (simple, multifocal, torique)",
      "Intervention en ambulatoire, sous anesthésie locale",
      "Reprise des activités en quelques jours",
    ],
    featured: true,
  },
  {
    slug: "glaucome",
    name: "Prise en charge du glaucome",
    shortDescription: "Un suivi rigoureux pour préserver votre nerf optique.",
    description:
      "Dépistage, mesure de la pression intraoculaire et suivi du champ visuel pour freiner l'évolution du glaucome. Traitements médicaux, laser ou chirurgicaux selon le stade de la maladie.",
    icon: "Activity",
    image: {
      src: "https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Optométriste examinant l'œil d'un patient avec un équipement de diagnostic",
      width: 1600,
      height: 1067,
    },
    href: "/soins/glaucome",
    highlights: [
      "Mesure de la pression intraoculaire et champ visuel",
      "Suivi régulier pour ralentir la progression",
      "Options laser et chirurgicales si nécessaire",
    ],
  },
  {
    slug: "retine",
    name: "Chirurgie et suivi de la rétine",
    shortDescription: "Un diagnostic précis pour les pathologies rétiniennes.",
    description:
      "Prise en charge de la DMLA, de la rétinopathie diabétique et du décollement de rétine, grâce à l'imagerie OCT et l'angiographie. Un plateau technique dédié pour un diagnostic précoce.",
    icon: "Eye",
    image: {
      src: "https://images.unsplash.com/photo-1632054227742-67e0e23595b0?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Imagerie de précision pour le diagnostic rétinien",
      width: 1600,
      height: 1067,
    },
    href: "/soins/retine",
    highlights: [
      "Imagerie OCT haute résolution",
      "Dépistage de la DMLA et de la rétinopathie diabétique",
      "Prise en charge coordonnée en cas d'urgence rétinienne",
    ],
  },
  {
    slug: "secheresse-oculaire",
    name: "Sécheresse oculaire",
    shortDescription: "Un diagnostic précis pour un soulagement durable.",
    description:
      "Évaluation complète du film lacrymal et des glandes de Meibomius pour identifier la cause exacte de la sécheresse oculaire, et proposer un traitement adapté plutôt qu'une solution générique.",
    icon: "Droplets",
    image: {
      src: "https://images.unsplash.com/photo-1617049483020-bf5a76956409?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Examen de la surface oculaire",
      width: 1600,
      height: 1067,
    },
    href: "/soins/secheresse-oculaire",
    highlights: [
      "Analyse du film lacrymal et des glandes de Meibomius",
      "Traitements adaptés à la cause identifiée",
      "Conseils personnalisés pour le quotidien (écrans, environnement)",
    ],
  },
  {
    slug: "examen-de-la-vue",
    name: "Examen de la vue",
    shortDescription: "Un bilan visuel complet, pour toute la famille.",
    description:
      "Mesure de l'acuité visuelle, réfraction, tonométrie et fond d'œil : un bilan complet pour détecter tout trouble de la vision, avec ou sans symptôme, à tout âge.",
    icon: "Eye",
    image: {
      src: "https://images.unsplash.com/photo-1576210117723-cd06449a467d?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Test de la vue en cabinet d'ophtalmologie",
      width: 1600,
      height: 1067,
    },
    href: "/soins/examen-de-la-vue",
    highlights: [
      "Bilan visuel complet en une seule visite",
      "Adapté aux enfants comme aux adultes",
      "Dépistage précoce des troubles de la vision",
    ],
  },
  {
    slug: "lentilles",
    name: "Adaptation de lentilles",
    shortDescription: "Le bon type de lentille, pour votre vue et votre confort.",
    description:
      "Adaptation personnalisée de lentilles souples, rigides ou spécifiques (kératocône, presbytie) avec essai en cabinet et suivi de tolérance, pour un confort optimal au quotidien.",
    icon: "Contact",
    image: {
      src: "https://images.unsplash.com/photo-1577410114274-ef015b5b6d29?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Lunettes et accessoires de correction visuelle",
      width: 1600,
      height: 1067,
    },
    href: "/soins/lentilles",
    highlights: [
      "Essai en cabinet avant prescription définitive",
      "Lentilles souples, rigides et spécifiques (kératocône, presbytie)",
      "Suivi de tolérance à chaque renouvellement",
    ],
  },
  {
    slug: "urgences",
    name: "Urgences ophtalmologiques",
    shortDescription: "Une prise en charge rapide en cas de douleur ou de traumatisme oculaire.",
    description:
      "Créneaux dédiés aux urgences oculaires : corps étranger, traumatisme, baisse brutale de vision, œil rouge douloureux. Une prise en charge le jour même selon la gravité des symptômes.",
    icon: "AlertTriangle",
    image: {
      src: "https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Consultation d'urgence en ophtalmologie",
      width: 1600,
      height: 1067,
    },
    href: "/soins/urgences",
    highlights: [
      "Créneaux d'urgence dédiés en journée",
      "Prise en charge prioritaire des baisses brutales de vision",
      "Orientation immédiate si hospitalisation nécessaire",
    ],
    featured: true,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
