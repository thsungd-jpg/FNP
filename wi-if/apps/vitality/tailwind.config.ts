import type { Config } from "tailwindcss";
import { baseTailwindPreset, vitalityPalette } from "@wi-if/design-tokens";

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
          ...vitalityPalette.primary,
        },
        navy: vitalityPalette.primary,
        glacial: vitalityPalette.glacial,
        dawn: vitalityPalette.dawn,
      },
    },
  },
  plugins: [],
};

export default config;
