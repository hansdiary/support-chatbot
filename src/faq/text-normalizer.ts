export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')                 // enlève accents
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')      // enlève ponctuation
    .replace(/\s+/g, ' ')             // espaces multiples
    .trim();
}
