/** Pure menu helpers with no data import, safe to use in client components. */

export type Diet = "veg" | "non-veg" | "egg";
export type Variant = { id: string; name: string; price: number };

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  /** Lowest price (the price of the smallest variant when variants exist). */
  price: number;
  description: string;
  image: string | null;
  diet: Diet;
  variants?: Variant[];
};

export type Restaurant = {
  name: string;
  tagline: string;
  cuisines: string[];
  address: string;
  phones: string[];
  hours: string;
  /** Opening hour (0–23, IST). */
  openHour: number;
  /** Closing hour (1–24, IST). */
  closeHour: number;
  lat: number;
  lng: number;
};

/** Cart/order line key: `<itemId>` or `<itemId>:<variantId>`. */
export const lineKey = (id: string, variant?: string) => (variant ? `${id}:${variant}` : id);

export function splitKey(key: string): { id: string; variant?: string } {
  const i = key.indexOf(":");
  return i < 0 ? { id: key } : { id: key.slice(0, i), variant: key.slice(i + 1) };
}

/**
 * Resolve an item + optional variant to a priced line. Returns undefined when the
 * item does not exist, a required variant is missing, or an unknown variant is given.
 */
export function resolveLine(
  item: MenuItem | undefined,
  variant?: string,
): { name: string; price: number; variant?: string } | undefined {
  if (!item) return undefined;
  if (!item.variants?.length) return variant ? undefined : { name: item.name, price: item.price };
  const v = item.variants.find((x) => x.id === variant);
  return v ? { name: `${item.name} (${v.name})`, price: v.price, variant: v.id } : undefined;
}

/** All valid cart keys for a menu. */
export const allKeys = (items: MenuItem[]) =>
  items.flatMap((i) => (i.variants?.length ? i.variants.map((v) => lineKey(i.id, v.id)) : [i.id]));
