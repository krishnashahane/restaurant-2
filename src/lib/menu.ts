import data from "@/data/menu.json";
import type { MenuItem, Restaurant } from "./menu-utils";

export * from "./menu-utils";

export const restaurant: Restaurant = data.info;
export const categories: string[] = data.categories;
export const items: MenuItem[] = data.items as MenuItem[];

const byId = new Map(items.map((i) => [i.id, i]));
export function getItem(id: string): MenuItem | undefined {
  return byId.get(id);
}
