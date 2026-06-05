/**
 * Turns internal printing terms into plain English. The whole point of Printsy is that a
 * beginner never has to learn jargon, so this is the only place those terms live and the
 * UI always renders the friendly version.
 */

import type { Material, PrinterType } from "../types/common";

interface Described {
  label: string;
  description: string;
}

const MATERIALS: Record<Material, Described> = {
  pla: { label: "Everyday plastic", description: "A great all-rounder. Strong enough for most things and easy to make." },
  petg: { label: "Tougher plastic", description: "More durable and water friendly. Good for things that get handled a lot." },
  tpu: { label: "Bendy rubber", description: "Soft and flexible, like a phone case or a grip." },
  resin: { label: "Fine-detail resin", description: "Captures tiny details with a smooth finish. Best for figurines." },
};

const PRINTERS: Record<PrinterType, Described> = {
  fdm: { label: "Standard 3D printer", description: "The common kind. Great for everyday objects." },
  resin: { label: "High-detail printer", description: "For crisp, finely detailed pieces." },
};

export function materialLabel(material: Material): string {
  return MATERIALS[material].label;
}

export function materialDescription(material: Material): string {
  return MATERIALS[material].description;
}

export function printerTypeLabel(type: PrinterType): string {
  return PRINTERS[type].label;
}

export function printerTypeDescription(type: PrinterType): string {
  return PRINTERS[type].description;
}

// Joins a list into readable English: "A, B and C".
function listToText(parts: string[]): string {
  if (parts.length <= 1) return parts[0] ?? "";
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

export function materialsSummary(materials: Material[]): string {
  return listToText(materials.map(materialLabel));
}

export function printerSummary(types: PrinterType[]): string {
  return listToText(types.map(printerTypeLabel));
}

// A rough, friendly weight feel based on volume. Avoids exposing grams of filament.
export function makeEffortLabel(estimatedTimeHours: number): string {
  if (estimatedTimeHours <= 3) return "Quick to make";
  if (estimatedTimeHours <= 8) return "An afternoon project";
  return "A bigger build";
}
