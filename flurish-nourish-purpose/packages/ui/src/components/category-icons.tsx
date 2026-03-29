"use client";

import * as React from "react";
import {
  Leaf,
  Sprout,
  Grape,
  TreePine,
  Droplet,
  Droplets,
  FlaskConical,
  Gem,
  Zap,
  Mountain,
  Pipette,
  Link2,
  Waves,
  ShieldCheck,
  Flower2,
  CircleDot,
  Sun,
  Moon,
  Sunrise,
  Timer,
  RefreshCw,
  Scale,
  Brain,
  TrendingUp,
  Utensils,
  Microscope,
  Lightbulb,
  Heart,
  Flame,
  Ban,
  Snowflake,
  BarChart3,
  AlertTriangle,
  Hexagon,
  OctagonAlert,
  type LucideIcon,
} from "lucide-react";

// ─── Ingredient Category Icons ───────────────────────────────────

export const categoryIcons: Record<string, LucideIcon> = {
  herb: Leaf,
  root: Sprout,
  seed: Sprout,
  fruit: Grape,
  fungus: TreePine,
  superfood: Zap,
  oil: Droplet,
  mineral: Gem,
  extract: FlaskConical,
  vegetable: Leaf,
  butter: CircleDot,
  clay: Mountain,
  wax: CircleDot,
  essential_oil: Droplets,
  emulsifier: Link2,
  surfactant: Waves,
  preservative: ShieldCheck,
  active_compound: Zap,
  hydrosol: Pipette,
};

// ─── Skin Type Icons ─────────────────────────────────────────────

export const skinTypeIcons: Record<string, LucideIcon> = {
  dry: Droplets,
  oily: Droplet,
  combination: Waves,
  sensitive: Flower2,
  normal: Zap,
  mature: Flower2,
  acne_prone: CircleDot,
};

// ─── Hair Type Icons ─────────────────────────────────────────────

export const hairTypeIcons: Record<string, LucideIcon> = {
  dry: Droplets,
  oily: Droplet,
  fine: Sprout,
  thick: Leaf,
  curly: Waves,
  straight: Link2,
  color_treated: Pipette,
  damaged: Zap,
  normal: Zap,
  low_porosity: ShieldCheck,
  high_porosity: Waves,
};

// ─── Vitality Pillar Icons ───────────────────────────────────────

export const pillarIcons: Record<string, LucideIcon> = {
  hydration: Droplets,
  ph_balance: Scale,
  autophagy: RefreshCw,
  fasting: Timer,
  circadian: Sunrise,
};

// ─── Safety Tier Icons ───────────────────────────────────────────

export const safetyTierIcons: LucideIcon[] = [
  AlertTriangle,
  Hexagon,
  OctagonAlert,
  Ban,
];

// ─── Circadian Event Icons ───────────────────────────────────────

export const circadianIcons: Record<string, LucideIcon> = {
  temperature: Flame,
  sleep: Moon,
  wake: Sun,
  energy: Zap,
  focus: Brain,
  peak: TrendingUp,
  meal: Utensils,
  science: Microscope,
  insight: Lightbulb,
  heart: Heart,
  metabolism: Flame,
  fasting: Ban,
  sunrise: Sunrise,
  cold: Snowflake,
  rest: Moon,
  data: BarChart3,
  dream: Moon,
};

// ─── Synthesizer Icons ───────────────────────────────────────────

export const synthesizerSectionIcons: Record<string, LucideIcon> = {
  science: Microscope,
  dosage: Pipette,
  preparation: Utensils,
  recipe: Utensils,
  caution: AlertTriangle,
  reference: FlaskConical,
};

export const synthesizerOutputIcons: LucideIcon[] = [
  Microscope,
  Pipette,
  Utensils,
  BarChart3,
];

export const synthesizerTierIcons: LucideIcon[] = [Zap, Gem, Brain];

// ─── Edition Icons ───────────────────────────────────────────────

export const editionIcons: Record<string, LucideIcon> = {
  herbal: Leaf,
  cosmetology: Droplets,
  vitality: Zap,
};

// ─── Render Helpers ──────────────────────────────────────────────

interface IconProps {
  className?: string;
}

export function CategoryIcon({ category, className = "size-4" }: { category: string } & IconProps) {
  const Icon = categoryIcons[category] ?? Leaf;
  return <Icon className={className} />;
}

export function SkinTypeIcon({ skinType, className = "size-4" }: { skinType: string } & IconProps) {
  const Icon = skinTypeIcons[skinType] ?? Flower2;
  return <Icon className={className} />;
}

export function HairTypeIcon({ hairType, className = "size-4" }: { hairType: string } & IconProps) {
  const Icon = hairTypeIcons[hairType] ?? Waves;
  return <Icon className={className} />;
}

export function EditionIcon({ edition, className = "size-4" }: { edition: string } & IconProps) {
  const Icon = editionIcons[edition] ?? Leaf;
  return <Icon className={className} />;
}

export function PillarIcon({ pillar, className = "size-4" }: { pillar: string } & IconProps) {
  const Icon = pillarIcons[pillar] ?? Zap;
  return <Icon className={className} />;
}
