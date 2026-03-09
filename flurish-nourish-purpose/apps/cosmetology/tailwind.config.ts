import type { Config } from "tailwindcss";
import { baseTailwindPreset, cosmetologyPalette } from "@fnp/design-tokens";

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
          ...cosmetologyPalette.primary,
        },
        accent: {
          ...cosmetologyPalette.accent,
        },
        plum: cosmetologyPalette.primary,
        rose: cosmetologyPalette.accent,
        champagne: cosmetologyPalette.champagne,
      },
    },
  },
  plugins: [],
};

export default config;
