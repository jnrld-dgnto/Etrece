import type { categories } from "./service-categories";

export type Category = (typeof categories)[number][0];

export type Service = {
  id: string;
  name: string;
  category: Category;
  keywords: string[];
  description: string;
  requirements: string[];
  fees: string;
  processingTime: string;
  instructions: string;
};

// Populate only with city-approved information.
export const services: readonly Service[] = [];

export function findServices(
  directory: readonly Service[],
  query: string,
  category: Category | "All" = "All",
  categoryLabel: (category: Category) => string = (name) => name,
) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return directory.filter((service) => {
    if (category !== "All" && service.category !== category) return false;
    const text = [service.name, service.category, categoryLabel(service.category), ...service.keywords].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
