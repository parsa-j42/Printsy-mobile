// Helper for building correctly sized Unsplash URLs. These are verified, working photo
// ids; any that fail at runtime fall back to illustrated art via SmartImage.
export function unsplash(id: string, width = 800): string {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`;
}
