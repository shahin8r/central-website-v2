import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { vitec } from "./index";
import { mapEstate, sortProperties } from "./mappers";
import { VitecError } from "./transport";
import type { EstateType } from "./schemas";
const cached = <Args extends unknown[], Result>(
  fn: (...args: Args) => Promise<Result>,
  key: string,
) => unstable_cache(fn, [key], { revalidate: 120, tags: ["vitec"] });
export const getReferences = cache(
  cached(async () => {
    const lists = await Promise.all(
      ["1480", "1481", "1383"].map((code) => vitec().listEstates(code)),
    );
    return [...new Map(lists.flat().map((item) => [item.id, item])).values()];
  }, "vitec-estate-references-v2"),
);
const getRawEstate = cached(
  async (id: string, type: EstateType) => vitec().estate(id, type),
  "vitec-estate",
);
const getBroker = cached(
  async (id: string) => vitec().broker(id),
  "vitec-broker",
);
const getAssociation = cached(
  async (id: string) => vitec().association(id),
  "vitec-association",
);
const getViewings = cached(
  async (id: string) => vitec().listingViewings(id),
  "vitec-listing-viewings",
);
export const getProperty = cache(async (id: string) => {
  const ref = (await getReferences()).find((r) => r.id === id);
  if (!ref) return null;
  let estate;
  try {
    estate = await getRawEstate(id, ref.type);
  } catch (e) {
    if (e instanceof VitecError && e.status === 404) return null;
    throw e;
  }
  if (!estate.advertiseOn.homepage) return null;
  const associationId =
    typeof estate.association?.id === "string" ? estate.association.id : null;
  const [broker, association, viewings] = await Promise.all([
    estate.assignment.responsibleBroker
      ? getBroker(estate.assignment.responsibleBroker)
      : null,
    associationId ? getAssociation(associationId) : null,
    getViewings(id),
  ]);
  const property = mapEstate(ref, estate, broker, association, viewings);
  return property.published ? property : null;
});
export async function mapLimited<T, R>(
  items: T[],
  fn: (item: T) => Promise<R>,
  limit = 4,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let index = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (index < items.length) {
        const i = index++;
        results[i] = await fn(items[i]);
      }
    }),
  );
  return results;
}
export const getProperties = cache(async () =>
  sortProperties(
    (await mapLimited(await getReferences(), (r) => getProperty(r.id))).filter(
      (p): p is NonNullable<typeof p> => p !== null,
    ),
  ),
);
