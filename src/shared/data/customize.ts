// Options for the customizer, shared by both apps so the editor offers the same choices.

export interface PrintColor {
  name: string;
  hex: string;
}

export const PRINT_COLORS: PrintColor[] = [
  { name: "Coral", hex: "#FF6B5B" },
  { name: "Sunshine", hex: "#F5A524" },
  { name: "Mint", hex: "#2DD4A7" },
  { name: "Sky", hex: "#5BB6FF" },
  { name: "Grape", hex: "#7C5CFC" },
  { name: "Blush", hex: "#FF8FA3" },
  { name: "Forest", hex: "#2F8F5B" },
  { name: "Charcoal", hex: "#2B2233" },
  { name: "Cloud", hex: "#F4EEE8" },
];

// Friendly strength choices that map to a hidden technical setting (infill).
export const STURDINESS = [
  { value: "light", label: "Light", hint: "Lighter and cheaper" },
  { value: "standard", label: "Standard", hint: "A good balance" },
  { value: "strong", label: "Strong", hint: "Built to last" },
] as const;

export type Sturdiness = (typeof STURDINESS)[number]["value"];

// Example prompts shown on the create screen to get people started.
export const PROMPT_IDEAS = [
  "a tiny dragon holding a heart",
  "a planter shaped like a sleepy cat",
  "a name keychain for my daughter",
  "a stand for my headphones",
  "a chess set with dinosaurs",
];

// Size affects the suggested price roughly with volume, kept simple here.
export function priceFactorForScale(scalePercent: number): number {
  const s = scalePercent / 100;
  // Somewhere between linear and cubic so bigger costs more without being scary.
  return Number((0.4 + 0.6 * s * s).toFixed(2));
}
