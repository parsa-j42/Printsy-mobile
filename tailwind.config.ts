import type { Config } from "tailwindcss";
// Same canonical tokens the web app uses, kept in sync via scripts/sync-shared.sh.
import { colors, fontSize, palette, radius } from "./src/shared/theme/tokens";

// React Native loads each font weight as its own family (a platform constraint), so the
// font families below map to the specific weights loaded in App.tsx. Components pick the
// weight explicitly (font-sans-semibold, font-display-bold, etc.).
const config: Config = {
  content: ["./App.tsx", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ...colors,
        brand: palette,
      },
      borderRadius: {
        xs: radius.xs,
        sm: radius.sm,
        md: radius.md,
        lg: radius.lg,
        xl: radius.xl,
        "2xl": radius["2xl"],
        pill: radius.pill,
      },
      fontFamily: {
        sans: ["PlusJakartaSans_400Regular"],
        "sans-medium": ["PlusJakartaSans_500Medium"],
        "sans-semibold": ["PlusJakartaSans_600SemiBold"],
        "sans-bold": ["PlusJakartaSans_700Bold"],
        display: ["BricolageGrotesque_600SemiBold"],
        "display-bold": ["BricolageGrotesque_700Bold"],
      },
      fontSize: Object.fromEntries(
        Object.entries(fontSize).map(([name, pair]) => [name, [...pair]]),
      ) as Record<string, [string, string]>,
    },
  },
  plugins: [],
};

export default config;
