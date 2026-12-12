// Maps Embed keys are browser-visible and must have website/API restrictions.
export function propertyMapUrl(query: string): string | null {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!key) return null;
  const params = new URLSearchParams({ key, q: query });
  return `https://www.google.com/maps/embed/v1/place?${params}`;
}
