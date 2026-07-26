import {
  Activity,
  Sparkles,
  Zap,
  Smile,
  Eye,
  ScanEye,
  Focus,
  Aperture,
  Droplets,
  Contact,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/features/services/types";

/**
 * features/services/icon-map.tsx
 * Associe le champ `icon` (string) des données de service à un composant
 * Lucide réel. Garde les presets indépendants de tout composant React.
 * Étendu avec des icônes vision/ophtalmologie pour le preset VisionElite.
 */
export const serviceIconMap: Record<Service["icon"], LucideIcon> = {
  Activity,
  Sparkles,
  Zap,
  Smile,
  Eye,
  ScanEye,
  Focus,
  Aperture,
  Droplets,
  Contact,
  AlertTriangle,
};
