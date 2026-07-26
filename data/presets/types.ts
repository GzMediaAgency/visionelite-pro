import type { Service } from "@/features/services/types";
import type { TeamMember } from "@/data/presets/shared-types";
import type { FaqItem } from "@/data/presets/shared-types";
import type { BlogArticle } from "@/data/presets/shared-types";
import type { PricingCategory } from "@/data/presets/shared-types";
import type { Testimonial } from "@/data/presets/shared-types";
import type { HeroContent } from "@/data/presets/shared-types";
import type { WhyUsItem } from "@/data/presets/shared-types";
import type { StatItem } from "@/data/presets/shared-types";
import type { ProcessStep } from "@/data/presets/shared-types";
import type { BeforeAfterCase } from "@/data/presets/shared-types";
import type { CertificationBadge } from "@/data/presets/shared-types";

/**
 * data/presets/types.ts
 * -----------------------------------------------------------------------
 * Contrat que doit respecter CHAQUE preset métier (dentiste, kiné,
 * ophtalmologie, dermato, ostéopathe, médecin généraliste...).
 *
 * Ajouter un nouveau métier = créer un dossier data/presets/<metier>/ qui
 * exporte un objet conforme à `SpecialtyPreset`, puis l'enregistrer dans
 * data/active.ts. Aucun composant n'a besoin d'être modifié.
 *
 * `whyUsItems`, `statsItems`, `processSteps` et `beforeAfterCases`
 * (sections homepage "Pourquoi nous choisir", "Chiffres animés",
 * "Déroulement" et "Avant/Après") ont rejoint ce contrat pour que CHAQUE
 * métier ait un contenu entièrement cohérent — elles vivaient auparavant
 * dans des fichiers globaux non liés aux presets, ce qui aurait fait
 * apparaître du contenu dentaire sur un site kiné ou ophtalmologie.
 * -----------------------------------------------------------------------
 */
export interface SpecialtyPreset {
  services: Service[];
  team: TeamMember[];
  faqItems: FaqItem[];
  blogArticles: BlogArticle[];
  pricingCategories: PricingCategory[];
  testimonials: Testimonial[];
  aggregateRating: { ratingValue: number; reviewCount: number; bestRating: number };
  heroContent: HeroContent;
  whyUsItems: WhyUsItem[];
  statsItems: StatItem[];
  processSteps: ProcessStep[];
  beforeAfterCases: BeforeAfterCase[];
  certificationBadges: CertificationBadge[];
  getServiceBySlug: (slug: string) => Service | undefined;
  getArticleBySlug: (slug: string) => BlogArticle | undefined;
}
