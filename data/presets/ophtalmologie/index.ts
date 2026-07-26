import { services, getServiceBySlug } from "@/data/presets/ophtalmologie/services";
import { team } from "@/data/presets/ophtalmologie/team";
import { faqItems } from "@/data/presets/ophtalmologie/faq";
import { blogArticles, getArticleBySlug } from "@/data/presets/ophtalmologie/blog";
import { pricingCategories } from "@/data/presets/ophtalmologie/pricing";
import { testimonials, aggregateRating } from "@/data/presets/ophtalmologie/testimonials";
import { heroContent } from "@/data/presets/ophtalmologie/hero";
import { whyUsItems } from "@/data/presets/ophtalmologie/why-us";
import { statsItems } from "@/data/presets/ophtalmologie/stats";
import { processSteps } from "@/data/presets/ophtalmologie/process";
import { beforeAfterCases } from "@/data/presets/ophtalmologie/before-after";
import { certificationBadges } from "@/data/presets/ophtalmologie/certifications";
import type { SpecialtyPreset } from "@/data/presets/types";

/**
 * data/presets/ophtalmologie/index.ts
 * Point d'entrée du preset "Ophtalmologie" — VisionElite Pro.
 */
const ophtalmologiePreset: SpecialtyPreset = {
  services,
  team,
  faqItems,
  blogArticles,
  pricingCategories,
  testimonials,
  aggregateRating,
  heroContent,
  whyUsItems,
  statsItems,
  processSteps,
  beforeAfterCases,
  certificationBadges,
  getServiceBySlug,
  getArticleBySlug,
};

export default ophtalmologiePreset;
