// ============================================================================
// FNP Design Tokens
// Shared color palettes, typography, spacing, and edition-specific themes
// ============================================================================

// ---------------------------------------------------------------------------
// Typography
// ---------------------------------------------------------------------------
export const typography = {
  fonts: {
    heading: '"Outfit", "Georgia", "Times New Roman", serif',
    body: '"Inter", "Calibri", "Helvetica Neue", "Arial", sans-serif',
    mono: '"JetBrains Mono", "Fira Code", monospace',
  },
  sizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
  },
  weights: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  lineHeights: {
    tight: "1.25",
    snug: "1.375",
    normal: "1.5",
    relaxed: "1.625",
    loose: "2",
  },
} as const;

// ---------------------------------------------------------------------------
// Shared Colors
// ---------------------------------------------------------------------------
export const sharedColors = {
  white: "#FFFFFF",
  black: "#0A0A0A",
  gray: {
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#E5E5E5",
    300: "#D4D4D4",
    400: "#A3A3A3",
    500: "#737373",
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717",
    950: "#0A0A0A",
  },
} as const;

// ---------------------------------------------------------------------------
// Edition-Specific Palettes
// ---------------------------------------------------------------------------
export const herbalPalette = {
  name: "Herbal Edition",
  primary: {
    50: "#F0FDF4",
    100: "#DCFCE7",
    200: "#BBF7D0",
    300: "#86EFAC",
    400: "#4ADE80",
    500: "#2D6A4F", // Forest green — hero
    600: "#245740",
    700: "#1B4332",
    800: "#143326",
    900: "#0D2419",
    950: "#07130D",
  },
  accent: {
    50: "#FFF7ED",
    100: "#FFEDD5",
    200: "#FED7AA",
    300: "#FDBA74",
    400: "#FB923C",
    500: "#C68B59", // Warm gold
    600: "#A47148",
    700: "#835A3A",
    800: "#63442C",
    900: "#432E1E",
    950: "#221710",
  },
  surface: {
    primary: "#FAF8F5",   // Warm off-white
    secondary: "#F5F0EB",
    card: "#FFFFFF",
    elevated: "#FBF9F7",
  },
  semantic: {
    alkaline: "#2D6A4F",
    acidic: "#DC2626",
    neutral: "#6B7280",
    synergy: "#059669",
    caution: "#D97706",
    danger: "#DC2626",
  },
} as const;

export const cosmetologyPalette = {
  name: "Cosmetology Edition",
  primary: {
    50: "#FDF2F8",
    100: "#FCE7F3",
    200: "#FBCFE8",
    300: "#F9A8D4",
    400: "#F472B6",
    500: "#6B2D5B", // Deep plum — hero
    600: "#581F4D",
    700: "#45163D",
    800: "#330F2E",
    900: "#22091F",
    950: "#110510",
  },
  accent: {
    50: "#FFF5F7",
    100: "#FFE4E9",
    200: "#FECDD3",
    300: "#FCA5A5",
    400: "#D4A0A0", // Dusty rose
    500: "#B87474",
    600: "#9C5D5D",
    700: "#804848",
    800: "#633535",
    900: "#472424",
    950: "#231212",
  },
  champagne: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#C9A96E", // Champagne gold
    600: "#A48A56",
    700: "#806C42",
    800: "#5C4E30",
    900: "#3A3220",
    950: "#1E1910",
  },
  surface: {
    primary: "#FBF8FA",   // Cool blush white
    secondary: "#F5F0F3",
    card: "#FFFFFF",
    elevated: "#FDF9FB",
  },
  semantic: {
    safe: "#059669",
    concern: "#D97706",
    avoid: "#DC2626",
    comedogenic_low: "#10B981",
    comedogenic_mid: "#F59E0B",
    comedogenic_high: "#EF4444",
  },
} as const;

export const vitalityPalette = {
  name: "Vitality Edition",
  primary: {
    50: "#EFF6FF",
    100: "#DBEAFE",
    200: "#BFDBFE",
    300: "#93C5FD",
    400: "#60A5FA",
    500: "#1A365D", // Deep navy — hero
    600: "#152C4E",
    700: "#10223E",
    800: "#0C192F",
    900: "#080F1F",
    950: "#040810",
  },
  glacial: {
    50: "#F0FDFA",
    100: "#CCFBF1",
    200: "#99F6E4",
    300: "#5EEAD4",
    400: "#2DD4BF",
    500: "#A2D2DF", // Glacial blue
    600: "#7BB8C8",
    700: "#5A9EB1",
    800: "#3E8499",
    900: "#276A82",
    950: "#14364A",
  },
  dawn: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#D4956B", // Dawn amber
    600: "#B97A52",
    700: "#9E613C",
    800: "#834A29",
    900: "#683518",
    950: "#341B0C",
  },
  surface: {
    primary: "#F8FAFC",   // Cool slate white
    secondary: "#F1F5F9",
    card: "#FFFFFF",
    elevated: "#F9FAFB",
  },
  semantic: {
    alkaline: "#10B981",
    acidic: "#EF4444",
    circadian_active: "#3B82F6",
    fasting: "#8B5CF6",
    autophagy: "#06B6D4",
  },
} as const;

// ---------------------------------------------------------------------------
// Spacing & Layout
// ---------------------------------------------------------------------------
export const spacing = {
  px: "1px",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  3.5: "0.875rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  7: "1.75rem",
  8: "2rem",
  9: "2.25rem",
  10: "2.5rem",
  12: "3rem",
  14: "3.5rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  28: "7rem",
  32: "8rem",
  36: "9rem",
  40: "10rem",
} as const;

export const borderRadius = {
  none: "0",
  sm: "0.125rem",
  base: "0.25rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  full: "9999px",
} as const;

// ---------------------------------------------------------------------------
// Animations (Framer Motion)
// ---------------------------------------------------------------------------
export const motionTokens = {
  duration: {
    fast: 0.15,
    normal: 0.3,
    slow: 0.5,
    reveal: 0.8,
  },
  ease: {
    default: [0.25, 0.1, 0.25, 1],
    in: [0.42, 0, 1, 1],
    out: [0, 0, 0.58, 1],
    inOut: [0.42, 0, 0.58, 1],
    spring: { type: "spring", stiffness: 300, damping: 24 },
  },
} as const;

// ---------------------------------------------------------------------------
// Breakpoints
// ---------------------------------------------------------------------------
export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ---------------------------------------------------------------------------
// Performance Targets
// ---------------------------------------------------------------------------
export const performanceTargets = {
  lighthouseScore: 95,
  fcp: "< 1.2s",
  lcp: "< 2.5s",
  cls: "< 0.1",
  fid: "< 100ms",
  ttfb: "< 200ms",
} as const;

export const baseTailwindPreset = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        ...sharedColors,
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
};

export const editionThemeVariables = {
  herbal: {
    "--background": "36 33% 97%",
    "--foreground": "153 43% 12%",
    "--card": "0 0% 100%",
    "--card-foreground": "153 43% 12%",
    "--primary": "153 43% 29%",
    "--primary-foreground": "0 0% 98%",
    "--secondary": "30 31% 56%",
    "--secondary-foreground": "0 0% 4%",
    "--muted": "36 31% 93%",
    "--muted-foreground": "153 18% 36%",
    "--accent": "30 31% 56%",
    "--accent-foreground": "0 0% 4%",
    "--destructive": "0 84% 60%",
    "--destructive-foreground": "0 0% 98%",
    "--border": "36 17% 86%",
    "--input": "36 17% 86%",
    "--ring": "153 43% 29%",
  },
  cosmetology: {
    "--background": "320 20% 98%",
    "--foreground": "319 40% 10%",
    "--card": "0 0% 100%",
    "--card-foreground": "319 40% 10%",
    "--primary": "318 41% 30%",
    "--primary-foreground": "0 0% 98%",
    "--secondary": "37 45% 61%",
    "--secondary-foreground": "319 40% 10%",
    "--muted": "320 25% 94%",
    "--muted-foreground": "320 16% 40%",
    "--accent": "360 39% 73%",
    "--accent-foreground": "319 40% 10%",
    "--destructive": "0 84% 60%",
    "--destructive-foreground": "0 0% 98%",
    "--border": "320 14% 87%",
    "--input": "320 14% 87%",
    "--ring": "318 41% 30%",
  },
  vitality: {
    "--background": "210 40% 98%",
    "--foreground": "214 56% 14%",
    "--card": "0 0% 100%",
    "--card-foreground": "214 56% 14%",
    "--primary": "214 56% 23%",
    "--primary-foreground": "0 0% 98%",
    "--secondary": "198 46% 76%",
    "--secondary-foreground": "214 56% 14%",
    "--muted": "210 32% 94%",
    "--muted-foreground": "214 24% 40%",
    "--accent": "25 55% 63%",
    "--accent-foreground": "214 56% 14%",
    "--destructive": "0 84% 60%",
    "--destructive-foreground": "0 0% 98%",
    "--border": "210 20% 86%",
    "--input": "210 20% 86%",
    "--ring": "214 56% 23%",
  },
} as const;
