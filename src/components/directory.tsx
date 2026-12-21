import { Image } from "expo-image";
import { router } from "expo-router";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { darkColors, lightColors, fontFamily } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";
import type { Category, Service } from "@/screens/services-screen";

type Filter = Category | "All";
const searchIcon = require("@/assets/images/dashboard/search.svg");

function Filters({
  filters,
  selected,
}: {
  filters: readonly Filter[];
  selected: Filter;
}) {
  const { dark } = usePalette();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const positions = useRef<Record<string, number>>({});
  useEffect(() => {
    scroll.current?.scrollTo({
      x: Math.max(0, (positions.current[selected] ?? 0) - 20),
    });
  }, [selected]);

  return (
    <ScrollView
      horizontal
      ref={scroll}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filters}
      style={styles.filterBar}
    >
      {filters.map((name) => (
        <Pressable
          key={name}
          accessibilityRole="button"
          accessibilityState={{ selected: selected === name }}
          onLayout={({ nativeEvent: { layout } }) => {
            positions.current[name] = layout.x;
            if (name === selected)
              scroll.current?.scrollTo({
                x: Math.max(0, layout.x - 20),
                animated: false,
              });
          }}
          onPress={() => router.setParams({ category: name })}
          style={({ pressed }) => [
            styles.chip,
            dark && styles.darkChip,
            selected === name && styles.active,
            pressed &&
              (selected === name ? styles.activePressed : styles.pressed),
          ]}
        >
          <Text
            style={[
              styles.chipText,
              dark && styles.darkText,
              selected === name && styles.activeText,
            ]}
          >
            {name}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function findServices(
  directory: readonly Service[],
  query: string,
  category: Category | "All" = "All",
) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return directory.filter((service) => {
    if (category !== "All" && service.category !== category) return false;
    const text = [service.name, service.category, ...service.keywords]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

export function Directory({
  services,
  filters,
  searching = false,
  category = "All",
}: {
  services: readonly Service[];
  filters?: readonly Filter[];
  searching?: boolean;
  category?: Filter;
}) {
  const colors = usePalette();
  const [query, setQuery] = useState("");
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const suggestions = searching && !query.trim();
  const matches = findServices(services, query, category);
  const noMatches = !!query.trim() && services.length > 0;

  return (
    <SafeAreaView
      edges={searching ? ["left", "right", "bottom"] : ["top", "left", "right"]}
      style={[styles.screen, colors.dark && styles.darkSurface]}
    >
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
        data={suggestions ? matches.slice(0, 5) : matches}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            {!searching && (
              <Text
                accessibilityRole="header"
                style={[styles.heading, colors.dark && styles.darkText]}
              >
                Services
              </Text>
            )}
            {searching ? (
              <View style={[styles.field, colors.dark && styles.darkField]}>
                <Image
                  source={searchIcon}
                  tintColor={colors.accent}
                  style={styles.icon}
                />
                <TextInput
                  ref={input}
                  autoFocus
                  accessibilityLabel="Search city services"
                  placeholder="Search city services"
                  placeholderTextColor={colors.muted}
                  value={query}
                  onChangeText={setQuery}
                  returnKeyType="search"
                  autoCorrect={false}
                  style={[styles.input, colors.dark && styles.darkText]}
                />
                {!!query && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Clear search"
                    onPress={() => {
                      setQuery("");
                      input.current?.focus();
                    }}
                    style={styles.clear}
                  >
                    <Text style={[styles.name, colors.dark && styles.darkText]}>
                      ×
                    </Text>
                  </Pressable>
                )}
              </View>
            ) : (
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/search")}
                style={({ pressed }) => [
                  styles.field,
                  colors.dark && styles.darkField,
                  pressed && styles.pressed,
                ]}
              >
                <Image
                  source={searchIcon}
                  tintColor={colors.accent}
                  style={styles.icon}
                />
                <Text
                  style={[
                    styles.input,
                    colors.dark ? styles.darkMuted : styles.placeholder,
                  ]}
                >
                  Search city services
                </Text>
              </Pressable>
            )}
            {filters && <Filters filters={filters} selected={category} />}
            {suggestions && matches.length > 0 && (
              <Text style={[styles.name, colors.dark && styles.darkText]}>
                Suggested services
              </Text>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              router.push({ pathname: "/service", params: { id: item.id } })
            }
            style={({ pressed }) => [
              styles.item,
              colors.dark && styles.darkItem,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.summary}>
              <Text style={[styles.name, colors.dark && styles.darkText]}>
                {item.name}
              </Text>
              <Text style={[styles.meta, colors.dark && styles.darkMuted]}>
                {item.category}
              </Text>
            </View>
            <Text style={[styles.name, colors.dark && styles.darkText]}>›</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <EmptyState
            icon={
              searching
                ? searchIcon
                : require("@/assets/images/dashboard/services.svg")
            }
            title={noMatches ? "No matches found" : "No services listed yet"}
            message={
              noMatches
                ? "Try a different service name, category or keyword."
                : category === "All"
                  ? "City services will appear here once published."
                  : `Services in ${category} will appear here once published.`
            }
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: lightColors.surface },
  list: { width: "100%", maxWidth: 600, alignSelf: "center" },
  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 48 },
  header: { gap: 18, marginBottom: 20 },
  heading: {
    fontFamily,
    fontSize: 28,
    fontWeight: "700",
    color: lightColors.text,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: lightColors.field,
    borderColor: lightColors.divider,
    borderWidth: 1,
    borderRadius: 15,
    paddingLeft: 14,
    paddingRight: 4,
    minHeight: 54,
  },
  icon: { width: 23, height: 23 },
  input: {
    flex: 1,
    fontFamily,
    fontSize: 16,
    color: lightColors.text,
    paddingVertical: 12,
  },
  clear: {
    width: 44,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  filterBar: { flexGrow: 0 },
  activeText: { color: lightColors.surface },
  placeholder: { color: lightColors.muted },
  summary: { flex: 1, gap: 4 },
  filters: { gap: 8 },
  chip: {
    backgroundColor: lightColors.canvas,
    borderRadius: 24,
    paddingHorizontal: 16,
    minHeight: 44,
    justifyContent: "center",
  },
  active: { backgroundColor: lightColors.accent },
  activePressed: { backgroundColor: lightColors.accentPressed },
  chipText: {
    fontFamily,
    fontWeight: "600",
    fontSize: 14,
    color: lightColors.text,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 18,
    borderBottomColor: lightColors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  name: {
    fontFamily,
    fontWeight: "600",
    color: lightColors.text,
    fontSize: 17,
  },
  meta: { fontFamily, color: lightColors.muted, fontSize: 14 },
  pressed: { opacity: 0.65 },

  darkSurface: { backgroundColor: darkColors.surface },
  darkText: { color: darkColors.text },
  darkField: {
    backgroundColor: darkColors.field,
    borderColor: darkColors.divider,
  },
  darkMuted: { color: darkColors.muted },
  darkChip: { backgroundColor: darkColors.canvas },
  darkItem: { borderBottomColor: darkColors.border },
});
