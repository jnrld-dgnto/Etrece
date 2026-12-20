import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { darkColors, lightColors, fontFamily } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

const sampleRequests = [
  {
    service: "Birth certificate",
    reference: "ET-2026-0184",
    submitted: "2026-12-16",
    status: "Pending",
  },
  {
    service: "Medical assistance",
    reference: "ET-2026-0158",
    submitted: "2026-12-12",
    status: "Processing",
  },
  {
    service: "Business permit renewal",
    reference: "ET-2026-0132",
    submitted: "2026-12-03",
    status: "Approved",
  },
  {
    service: "Property tax clearance",
    reference: "ET-2026-0095",
    submitted: "2026-11-24",
    status: "Rejected",
  },
] as const;

export default function Requests() {
  const { dark } = usePalette();
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.screen, dark && styles.darkSurface]}
    >
      <FlatList
        contentContainerStyle={styles.content}
        data={sampleRequests}
        keyExtractor={(item) => item.reference}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text
              accessibilityRole="header"
              style={[styles.heading, dark && styles.darkText]}
            >
              My Requests
            </Text>
            <Text style={[styles.detail, dark && styles.darkMuted]}>
              Sample requests · Latest first
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View accessible style={[styles.card, dark && styles.darkCard]}>
            <View style={styles.row}>
              <Text style={[styles.name, dark && styles.darkText]}>
                {item.service}
              </Text>
              <Text style={[styles.badge, styles[item.status]]}>
                {item.status}
              </Text>
            </View>
            <Text
              selectable
              style={[styles.reference, dark && styles.darkText]}
            >
              {item.reference}
            </Text>
            <Text style={[styles.detail, dark && styles.darkMuted]}>
              Submitted{" "}
              {new Date(item.submitted).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                timeZone: "UTC",
              })}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  Pending: { color: "#805000", backgroundColor: "#FFF2CD" },
  Processing: { color: "#124BAE", backgroundColor: "#E5EFFF" },
  Approved: { color: "#126240", backgroundColor: "#DDF7EA" },
  Rejected: { color: "#A12536", backgroundColor: "#FFE8EB" },
  screen: { flex: 1, backgroundColor: lightColors.surface },
  content: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: 18,
    paddingBottom: 48,
    gap: 14,
  },
  header: { gap: 6, marginBottom: 10 },
  heading: {
    fontFamily,
    fontSize: 28,
    fontWeight: "700",
    color: lightColors.text,
  },
  card: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: lightColors.divider,
    gap: 6,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 4,
  },
  name: {
    fontFamily,
    fontSize: 17,
    fontWeight: "600",
    color: lightColors.text,
  },
  badge: {
    fontFamily,
    fontSize: 13,
    fontWeight: "600",
    borderRadius: 12,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  reference: {
    fontFamily,
    fontWeight: "500",
    fontSize: 14,
    color: lightColors.text,
  },
  detail: { fontFamily, fontSize: 14, color: lightColors.muted },

  darkSurface: { backgroundColor: darkColors.surface },
  darkText: { color: darkColors.text },
  darkCard: { borderColor: darkColors.divider },
  darkMuted: { color: darkColors.muted },
});
