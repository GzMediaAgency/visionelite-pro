/**
 * config/site.ts
 * ---------------------------------------------------------------------------
 * FICHIER DE PERSONNALISATION CENTRAL — DentalElite Pro
 * ---------------------------------------------------------------------------
 * Toutes les informations spécifiques au cabinet (nom, logo, couleurs,
 * coordonnées, horaires, réseaux sociaux, intégrations tierces, SEO...)
 * sont centralisées ici.
 *
 * Objectif : permettre de revendre ce template à des centaines de cabinets
 * (dentaires ou, plus largement, professions de santé) en ne modifiant QUE
 * ce fichier — aucun composant ne doit être touché.
 *
 * Toutes les valeurs textuelles / structurées propres au contenu (services,
 * équipe, avis, FAQ, articles de blog...) vivent dans /data et non ici :
 * ce fichier ne contient que l'identité et la configuration du cabinet.
 * ---------------------------------------------------------------------------
 */

export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "linkedin"
  | "youtube"
  | "tiktok";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label: string;
}

export interface OpeningHoursEntry {
  day:
    | "Lundi"
    | "Mardi"
    | "Mercredi"
    | "Jeudi"
    | "Vendredi"
    | "Samedi"
    | "Dimanche";
  open: string | null; // format "HH:mm", null si fermé
  close: string | null;
  note?: string; // ex: "Urgences uniquement"
}

export interface BrandColors {
  primary: string; // Bleu profond
  secondary: string; // Bleu médical
  accent: string; // Or premium
  background: string; // Fond
  surface: string; // Blanc
  foreground: string; // Texte
}

export interface IntegrationsConfig {
  googleMapsEmbedUrl: string;
  googleMapsPlaceUrl: string;
  doctolibUrl: string | null;
  whatsappNumber: string | null; // format international sans espaces, ex: "33612345678"
  calendlyUrl: string | null;
  googleAnalyticsId: string | null; // ex: "G-XXXXXXX"
  googleTagManagerId: string | null; // ex: "GTM-XXXXXXX"
  metaPixelId: string | null;
  googlePlaceId: string | null; // pour les avis Google
}

export interface SeoConfig {
  defaultTitle: string;
  titleTemplate: string; // ex: "%s | DentalElite Pro"
  defaultDescription: string;
  siteUrl: string;
  locale: string;
  themeColor: string;
  keywords: string[];
  twitterHandle: string | null;
  ogImage: string; // chemin public, ex: "/images/og-cover.jpg"
}

/**
 * Clé du preset de contenu actif (voir /data/presets/). Ajouter un métier :
 * créer data/presets/<clé>/, l'enregistrer dans data/active.ts, puis
 * ajouter la clé ici.
 */
export type PresetKey = "dentiste" | "kine" | "ophtalmologie";

/**
 * Type Schema.org le plus adapté au métier, utilisé par lib/schema.ts pour
 * le JSON-LD (meilleur référencement local que le générique "MedicalBusiness").
 * Référence : https://schema.org/MedicalOrganization
 */
export type MedicalSchemaType =
  | "Dentist"
  | "Physician"
  | "Physiotherapist"
  | "Dermatologist"
  | "MedicalBusiness";

export interface SiteConfig {
  /** Identité */
  name: string;
  shortName: string;
  legalName: string;
  tagline: string;
  description: string;
  logo: {
    light: string;
    dark: string;
    icon: string;
    width: number;
    height: number;
  };

  /** Praticien / spécialité — permet une déclinaison multi-spécialités */
  specialtyLabel: string; // ex: "Chirurgien-dentiste", "Médecin généraliste"...

  /** Preset de contenu actif — LE switch multi-spécialités (voir data/active.ts) */
  activePreset: PresetKey;

  /** Type Schema.org utilisé pour le JSON-LD (lib/schema.ts) */
  schemaType: MedicalSchemaType;

  /** Coordonnées */
  contact: {
    phone: string;
    phoneDisplay: string;
    email: string;
    address: {
      street: string;
      postalCode: string;
      city: string;
      country: string;
      countryCode: string;
    };
  };

  /** Horaires */
  openingHours: OpeningHoursEntry[];

  /** Réseaux sociaux */
  socials: SocialLink[];

  /** Couleurs de marque (doivent correspondre aux variables CSS du thème) */
  colors: BrandColors;

  /** Intégrations tierces */
  integrations: IntegrationsConfig;

  /** SEO global */
  seo: SeoConfig;
}

export const siteConfig: SiteConfig = {
  name: "VisionElite Pro",
  shortName: "VisionElite",
  legalName: "Centre d'Ophtalmologie VisionElite Pro SELARL",
  tagline: "Votre vision mérite l'excellence",
  description:
    "Centre d'ophtalmologie premium à Paris. Chirurgie réfractive (LASIK, PKR, SMILE), cataracte, glaucome et soins de la vision, dans un cadre à la pointe de la technologie.",
  logo: {
    light: "/images/logo-light.svg",
    dark: "/images/logo-dark.svg",
    icon: "/images/logo-icon.svg",
    width: 160,
    height: 40,
  },

  specialtyLabel: "Ophtalmologue",
  activePreset: "ophtalmologie",
  schemaType: "Physician",

  contact: {
    phone: "+33142000000",
    phoneDisplay: "01 42 00 00 00",
    email: "contact@visionelite-pro.fr",
    address: {
      street: "12 avenue de la République",
      postalCode: "75011",
      city: "Paris",
      country: "France",
      countryCode: "FR",
    },
  },

  openingHours: [
    { day: "Lundi", open: "09:00", close: "19:00" },
    { day: "Mardi", open: "09:00", close: "19:00" },
    { day: "Mercredi", open: "09:00", close: "19:00" },
    { day: "Jeudi", open: "09:00", close: "19:00" },
    { day: "Vendredi", open: "09:00", close: "18:00" },
    { day: "Samedi", open: "09:00", close: "13:00", note: "Urgences uniquement" },
    { day: "Dimanche", open: null, close: null },
  ],

  socials: [
    {
      platform: "instagram",
      url: "https://instagram.com/visionelitepro",
      label: "Instagram",
    },
    {
      platform: "facebook",
      url: "https://facebook.com/visionelitepro",
      label: "Facebook",
    },
    {
      platform: "linkedin",
      url: "https://linkedin.com/company/visionelitepro",
      label: "LinkedIn",
    },
  ],

  colors: {
    primary: "#0B2545",
    secondary: "#0EA5B7",
    accent: "#22D3EE",
    background: "#F7F9FC",
    surface: "#FFFFFF",
    foreground: "#2D3748",
  },

  integrations: {
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.999999!2d2.3730!3d48.8630!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1",
    googleMapsPlaceUrl: "https://maps.google.com/?q=12+avenue+de+la+République,+75011+Paris",
    doctolibUrl: "https://www.doctolib.fr/",
    whatsappNumber: "33612345678",
    calendlyUrl: null,
    googleAnalyticsId: null,
    googleTagManagerId: null,
    metaPixelId: null,
    googlePlaceId: null,
  },

  seo: {
    defaultTitle: "VisionElite Pro — Centre d'ophtalmologie premium à Paris",
    titleTemplate: "%s | VisionElite Pro",
    defaultDescription:
      "Centre d'ophtalmologie premium à Paris : chirurgie réfractive LASIK, PKR, SMILE, cataracte, glaucome. Une équipe experte, une technologie de pointe, un suivi personnalisé.",
    siteUrl: "https://www.visionelite-pro.fr",
    locale: "fr_FR",
    themeColor: "#0B2545",
    keywords: [
      "ophtalmologue Paris",
      "LASIK Paris",
      "chirurgie des yeux",
      "centre ophtalmologique Paris",
      "cataracte Paris",
      "glaucome",
      "examen de la vue Paris",
      "chirurgie réfractive",
    ],
    twitterHandle: null,
    ogImage: "/images/og-cover.jpg",
  },
};
