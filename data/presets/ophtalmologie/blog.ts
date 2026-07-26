import type { BlogArticle } from "@/data/presets/shared-types";

export const blogArticles: BlogArticle[] = [
  {
    slug: "guide-lasik-avant-apres",
    title: "LASIK : à quoi s'attendre avant, pendant et après l'intervention",
    excerpt:
      "Bilan d'éligibilité, déroulement de l'intervention, récupération : le parcours complet expliqué étape par étape.",
    content: [
      "Le LASIK corrige la myopie, l'hypermétropie et l'astigmatisme en remodelant la cornée au laser. Avant toute intervention, un bilan préopératoire complet évalue l'épaisseur cornéenne, la topographie de l'œil et la stabilité de votre correction.",
      "L'intervention elle-même dure moins de 15 minutes par œil, sous anesthésie locale par gouttes. Un volet cornéen est créé puis repositionné après le remodelage au laser, sans point de suture.",
      "La récupération est rapide : la majorité des patients retrouvent une vision fonctionnelle dès le lendemain. Quelques semaines sont nécessaires pour que la vision se stabilise complètement.",
    ],
    coverImage: {
      src: "https://images.unsplash.com/photo-1679496124676-fa7cc1724585?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Équipement de chirurgie laser ophtalmologique",
      width: 1600,
      height: 1067,
    },
    publishedAt: "2026-06-05",
    author: "Dr Alexandre Moreau",
    category: "LASIK",
    readingTime: "5 min",
  },
  {
    slug: "cataracte-quand-operer",
    title: "Cataracte : quand faut-il envisager l'opération ?",
    excerpt: "Symptômes, moment idéal pour opérer, et déroulement d'une chirurgie devenue routinière.",
    content: [
      "La cataracte se traduit par une opacification progressive du cristallin, entraînant une vision trouble, une sensibilité à la lumière et une perception des couleurs atténuée.",
      "Il n'existe pas de moment universel pour opérer : la décision dépend de la gêne ressentie dans la vie quotidienne, pas uniquement du stade d'opacification mesuré en consultation.",
      "L'intervention consiste à remplacer le cristallin opacifié par un implant intraoculaire, en ambulatoire sous anesthésie locale. C'est l'une des chirurgies les plus pratiquées et les plus sûres en ophtalmologie.",
    ],
    coverImage: {
      src: "https://images.unsplash.com/photo-1632054227742-67e0e23595b0?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Microscope de précision utilisé en chirurgie ophtalmologique",
      width: 1600,
      height: 1067,
    },
    publishedAt: "2026-05-18",
    author: "Dr Alexandre Moreau",
    category: "Cataracte",
    readingTime: "4 min",
  },
  {
    slug: "proteger-vue-ecrans",
    title: "Écrans et fatigue oculaire : les bons réflexes au quotidien",
    excerpt: "La règle des 20-20-20, l'éclairage, la posture : des gestes simples pour préserver votre vue.",
    content: [
      "La règle des 20-20-20 reste la référence : toutes les 20 minutes, regarder un point à 20 pieds (environ 6 mètres) pendant 20 secondes, pour relâcher l'accommodation de l'œil.",
      "Un éclairage ambiant adapté, ni trop faible ni trop contrasté avec l'écran, réduit significativement la fatigue visuelle en fin de journée.",
      "La sécheresse oculaire liée au temps d'écran s'explique en partie par une baisse du clignement — y penser consciemment, ou utiliser des larmes artificielles si besoin, fait une vraie différence.",
    ],
    coverImage: {
      src: "https://images.unsplash.com/photo-1617049483020-bf5a76956409?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Gros plan sur un œil",
      width: 1600,
      height: 1067,
    },
    publishedAt: "2026-04-10",
    author: "Dr Sarah Benali",
    category: "Prévention",
    readingTime: "3 min",
  },
  {
    slug: "depistage-vision-enfant",
    title: "À quel âge faire dépister la vue de son enfant ?",
    excerpt: "Les étapes clés du dépistage visuel chez l'enfant, de la naissance à l'entrée au CP.",
    content: [
      "Un premier dépistage est recommandé dès les premiers mois, puis vers 2-3 ans pour détecter un strabisme ou une amblyopie ('œil paresseux') — des troubles d'autant plus faciles à corriger qu'ils sont pris tôt.",
      "Avant l'entrée en maternelle et au CP, un contrôle systématique permet de repérer une myopie, une hypermétropie ou un astigmatisme qui pourrait gêner les apprentissages.",
      "Un enfant ne se plaint pas toujours de mal voir — il compense souvent sans le signaler. Un contrôle régulier reste le seul moyen fiable de dépistage.",
    ],
    coverImage: {
      src: "https://images.unsplash.com/photo-1576210117723-cd06449a467d?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Examen de la vue",
      width: 1600,
      height: 1067,
    },
    publishedAt: "2026-03-22",
    author: "Dr Thomas Lefèvre",
    category: "Enfants",
    readingTime: "4 min",
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
