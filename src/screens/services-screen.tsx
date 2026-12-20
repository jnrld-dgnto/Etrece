import { useLocalSearchParams } from "expo-router";

import { Directory } from "@/components/directory";

const categories = [
  "Health",
  "Civil Registry",
  "Business",
  "Taxes",
  "Welfare",
] as const;
export type Category = (typeof categories)[number];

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

const filters = ["All", ...categories] as const;

export default function Services() {
  const { category } = useLocalSearchParams<{ category?: string }>();
  const selected = filters.find((name) => name === category) ?? "All";
  return (
    <Directory services={services} filters={filters} category={selected} />
  );
}
