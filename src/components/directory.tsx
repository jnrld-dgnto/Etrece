import { useLanguage } from "@/hooks/use-language";
import { themed, usePalette } from "@/hooks/use-palette";
import { Image } from "expo-image";
import { router } from "expo-router";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { categories } from "@/constants/service-categories";
import { type Category, findServices, services } from "@/constants/services";
import { fontFamily } from "@/constants/theme";

const filters = ["All", ...categories.map(([name]) => name)] as const;
const searchIcon = require("@/assets/images/dashboard/search.svg");

function Filters({ selected }: { selected: Category | "All" }) {
  const { t } = useLanguage();
  const styles = useStyles();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const positions = useRef<Record<string, number>>({});
  useEffect(() => {
    scroll.current?.scrollTo({ x: Math.max(0, (positions.current[selected] ?? 0) - 20) });
  }, [selected]);

  return (
    <ScrollView horizontal ref={scroll} showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filters} style={{ flexGrow: 0 }}>
      {filters.map((name) => (
        <Pressable key={name} accessibilityRole="button" accessibilityState={{ selected: selected === name }}
          onLayout={({ nativeEvent: { layout } }) => {
            positions.current[name] = layout.x;
            if (name === selected) scroll.current?.scrollTo({ x: Math.max(0, layout.x - 20), animated: false });
          }}
          onPress={() => router.setParams({ category: name })}
          style={({ pressed }) => [styles.chip, selected === name && styles.active, pressed && styles.pressed]}>
          <Text style={[styles.chipText, selected === name && { color: "white" }]}>{t(name)}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

export function Directory({ searching = false, category = "All" }: {
  searching?: boolean;
  category?: Category | "All";
}) {
  const { t } = useLanguage();
  const styles = useStyles();
  const colors = usePalette();
  const [query, setQuery] = useState("");
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const suggestions = searching && !query.trim();
  const matches = findServices(services, query, category, t);
  const noMatches = !!query.trim() && services.length > 0;

  return (
    <SafeAreaView edges={searching ? ["left", "right", "bottom"] : ["top", "left", "right"]} style={styles.screen}>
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
            {!searching && <Text accessibilityRole="header" style={styles.heading}>{t("Services")}</Text>}
            {searching ? (
              <View style={styles.field}>
                <Image source={searchIcon} tintColor={colors.accent} style={styles.icon} />
                <TextInput ref={input} autoFocus accessibilityLabel={t("Search city services")}
                  placeholder={t("Search city services")} placeholderTextColor={colors.muted}
                  value={query} onChangeText={setQuery} returnKeyType="search"
                  autoCorrect={false} style={styles.input} />
                {!!query && (
                  <Pressable accessibilityRole="button" accessibilityLabel={t("Clear search")}
                    onPress={() => { setQuery(""); input.current?.focus(); }} style={styles.clear}>
                    <Text style={styles.name}>×</Text>
                  </Pressable>
                )}
              </View>
            ) : (
              <Pressable accessibilityRole="button" onPress={() => router.push("/search")}
                style={({ pressed }) => [styles.field, pressed && styles.pressed]}>
                <Image source={searchIcon} tintColor={colors.accent} style={styles.icon} />
                <Text style={[styles.input, { color: colors.muted }]}>{t("Search city services")}</Text>
              </Pressable>
            )}
            {!searching && <Filters selected={category} />}
            {suggestions && matches.length > 0 && <Text style={styles.name}>{t("Suggested services")}</Text>}
          </View>
        }
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button"
            onPress={() => router.push({ pathname: "/service", params: { id: item.id } })}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>{t(item.category)}</Text>
            </View>
            <Text style={styles.name}>›</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <EmptyState
            icon={searching ? searchIcon : require("@/assets/images/dashboard/services.svg")}
            title={noMatches ? t("No matches found") : t("No services listed yet")}
            message={noMatches ? t("Try a different service name, category or keyword.")
              : category === "All" ? t("City services will appear here once published.")
              : t("Services in {category} will appear here once published.").replace("{category}", t(category))}
          />
        }
      />
    </SafeAreaView>
  );
}

const useStyles = themed((colors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  list: { width: "100%", maxWidth: 600, alignSelf: "center" },
  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 48 },
  header: { gap: 18, marginBottom: 20 },
  heading: { fontFamily, fontSize: 28, fontWeight: "700", color: colors.text },
  field: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: colors.field, borderColor: colors.divider, borderWidth: 1, borderRadius: 15, paddingLeft: 14, paddingRight: 4, minHeight: 54 },
  icon: { width: 23, height: 23 },
  input: { flex: 1, fontFamily, fontSize: 16, color: colors.text, paddingVertical: 12 },
  clear: { width: 44, minHeight: 44, justifyContent: "center", alignItems: "center" },
  filters: { gap: 8 },
  chip: { backgroundColor: colors.canvas, borderRadius: 24, paddingHorizontal: 16, minHeight: 44, justifyContent: "center" },
  active: { backgroundColor: "#155BD6" },
  chipText: { fontFamily, fontWeight: "600", fontSize: 14, color: colors.text },
  item: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 18, borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth },
  name: { fontFamily, fontWeight: "600", color: colors.text, fontSize: 17 },
  meta: { fontFamily, color: colors.muted, fontSize: 14 },
  pressed: { opacity: 0.65 },
}));
