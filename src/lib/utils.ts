import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Same helper as the web app: merge conditional classes and let later Tailwind utilities
// win conflicts. NativeWind reads the resulting className string.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
