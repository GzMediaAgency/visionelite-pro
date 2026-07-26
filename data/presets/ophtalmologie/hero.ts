import type { HeroContent } from "@/data/presets/shared-types";
import { siteConfig } from "@/config/site";

/**
 * data/presets/ophtalmologie/hero.ts
 */
export const heroContent: HeroContent = {
  eyebrow: `${siteConfig.specialtyLabel} · ${siteConfig.contact.address.city}`,
  headlineLines: ["Votre vision mérite", "l'excellence."],
  description:
    "Centre d'ophtalmologie nouvelle génération spécialisé dans la chirurgie réfractive, la cataracte et les soins de la vision.",
  primaryCta: {
    label: "Prendre rendez-vous",
    href: siteConfig.integrations.doctolibUrl ?? "/rendez-vous",
    variant: "primary",
    external: Boolean(siteConfig.integrations.doctolibUrl),
  },
  secondaryCta: {
    label: "Découvrir nos traitements",
    href: "/soins",
    variant: "outline",
  },
  rating: {
    score: 5,
    patientCount: "3000+",
    label: "patients nous font confiance",
  },
  backgroundImage: {
    src: "https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?auto=format&fit=crop&w=2400&h=1600&q=80",
    alt: "Ophtalmologue examinant la vue d'un patient avec un équipement de diagnostic moderne",
    width: 2400,
    height: 1600,
  },
  floatingImage: {
    src: "https://images.unsplash.com/photo-1632054227742-67e0e23595b0?auto=format&fit=crop&w=800&h=1000&q=80",
    alt: "Microscope de précision pour le diagnostic ophtalmologique",
    width: 800,
    height: 1000,
  },
  floatingStat: {
    value: "99%",
    label: "de précision en chirurgie réfractive",
  },
};
