import { services, getServiceBySlug } from "@/data/presets/kine/services";
import { team } from "@/data/presets/kine/team";
import { faqItems } from "@/data/presets/kine/faq";
import { blogArticles, getArticleBySlug } from "@/data/presets/kine/blog";
import { pricingCategories } from "@/data/presets/kine/pricing";
import { testimonials, aggregateRating } from "@/data/presets/kine/testimonials";
import { heroContent } from "@/data/presets/kine/hero";
import { whyUsItems } from "@/data/presets/kine/why-us";
import { statsItems } from "@/data/presets/kine/stats";
import { processSteps } from "@/data/presets/kine/process";
import { beforeAfterCases } from "@/data/presets/kine/before-after";
import { certificationBadges } from "@/data/presets/kine/certifications";
import type { SpecialtyPreset } from "@/data/presets/types";

/**
 * data/presets/kine/index.ts
 * Point d'entrée du preset "Masseur-kinésithérapeute" — exemple de second
 * métier, démontrant le mécanisme multi-spécialités.
 */
const kinePreset: SpecialtyPreset = {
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

export default kinePreset;
