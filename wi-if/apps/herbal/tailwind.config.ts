import type { Config } from "tailwindcss";
import { baseTailwindPreset, herbalPalette } from "@wi-if/design-tokens";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [baseTailwindPreset as Partial<Config>],
  theme: {
    extend: {
      colors: {
        primary: {
          ...herbalPalette.primary,
        },
        accent: {
          ...herbalPalette.accent,
        },
        herbal: herbalPalette.primary,
        gold: herbalPalette.accent,
      },
    },
  },
  plugins: [],
};

export default config;
