import type { FaqItem } from "@/data/presets/shared-types";

export const faqItems: FaqItem[] = [
  {
    id: "f1",
    question: "Le LASIK est-il douloureux ?",
    answer:
      "Non. L'intervention se déroule sous anesthésie locale par gouttes, elle est indolore. Une sensation de gêne ou de sable dans l'œil peut persister quelques heures après, disparaissant généralement le lendemain.",
    category: "Soins",
  },
  {
    id: "f2",
    question: "Combien coûte une opération de la vue ?",
    answer:
      "Le tarif dépend de la technique (LASIK, PKR, SMILE) et n'est pas remboursé par l'Assurance Maladie dans la majorité des cas. Un devis personnalisé vous est remis après le bilan d'éligibilité — voir notre page Tarifs pour les montants indicatifs.",
    category: "Tarifs",
  },
  {
    id: "f3",
    question: "Suis-je éligible à la chirurgie réfractive ?",
    answer:
      "L'éligibilité dépend de votre correction, de l'épaisseur de votre cornée, de votre âge et de la stabilité de votre vue depuis au moins un an. Seul un bilan préopératoire complet permet de le confirmer.",
    category: "Soins",
  },
  {
    id: "f4",
    question: "Quelle est la récupération après une chirurgie LASIK ?",
    answer:
      "La plupart des patients retrouvent une vision fonctionnelle dès le lendemain et peuvent reprendre le travail sous 24 à 48h. La vision continue de se stabiliser sur plusieurs semaines.",
    category: "Soins",
  },
  {
    id: "f5",
    question: "Comment prendre rendez-vous ?",
    answer:
      "Le plus simple est de réserver en ligne via notre page Doctolib, accessible depuis le bouton « Prendre rendez-vous » en haut de chaque page. Vous pouvez aussi nous appeler ou nous écrire par WhatsApp.",
    category: "Rendez-vous",
  },
  {
    id: "f6",
    question: "Le centre prend-il en charge les urgences ophtalmologiques ?",
    answer:
      "Oui. Nous réservons des créneaux dédiés aux urgences (corps étranger, traumatisme, baisse brutale de vision, œil rouge douloureux) avec une prise en charge le jour même selon la gravité.",
    category: "Urgence",
  },
  {
    id: "f7",
    question: "La chirurgie de la cataracte est-elle remboursée ?",
    answer:
      "Oui, la chirurgie de la cataracte avec implant simple est prise en charge par l'Assurance Maladie. Les implants premium (multifocaux, toriques) font l'objet d'un dépassement, précisé dans le devis.",
    category: "Tarifs",
  },
  {
    id: "f8",
    question: "Puis-je amener mes enfants pour un examen de la vue ?",
    answer:
      "Bien sûr, le dépistage précoce des troubles visuels chez l'enfant est essentiel. Notre équipe est habituée à recevoir les plus jeunes patients dans un cadre rassurant.",
    category: "Général",
  },
];
