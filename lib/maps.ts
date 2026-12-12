// Browser-visible Maps Embed key reused from the previous website.
const mapsKey =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
  "AIzaSyCBUOdvSoeFZlFo_TCn7Bi-L1iCLXlsoZQ";

export function propertyMapUrl(query: string): string {
  const params = new URLSearchParams({ key: mapsKey, q: query });
  return `https://www.google.com/maps/embed/v1/place?${params}`;
}
