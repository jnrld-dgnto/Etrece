import { useLocalSearchParams } from "expo-router";
import { Directory } from "@/components/directory";
import { categories } from "@/constants/service-categories";

export default function Services() {
  const { category } = useLocalSearchParams<{ category?: string }>();
  const selected = categories.find(([name]) => name === category)?.[0] ?? "All";
  return <Directory category={selected} />;
}
