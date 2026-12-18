import { useLanguage } from "@/hooks/use-language";
import { themed } from "@/hooks/use-palette";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { sampleRequests } from "@/constants/dashboard";
import { fontFamily } from "@/constants/theme";

const badges = {
  Pending: { color: "#805000", backgroundColor: "#FFF2CD" },
  Processing: { color: "#124BAE", backgroundColor: "#E5EFFF" },
  Approved: { color: "#126240", backgroundColor: "#DDF7EA" },
  Rejected: { color: "#A12536", backgroundColor: "#FFE8EB" },
};

export default function Requests() {
  const { t, isFilipino } = useLanguage();
  const styles = useStyles();
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <FlatList
        contentContainerStyle={styles.content}
        data={sampleRequests}
        keyExtractor={(item) => item.reference}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.heading}>{t("My Requests")}</Text>
            <Text style={styles.detail}>{t("Sample requests · Latest first")}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View accessible style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.name}>{t(item.service)}</Text>
              <Text style={[styles.badge, badges[item.status]]}>{t(item.status)}</Text>
            </View>
            <Text selectable style={styles.reference}>{item.reference}</Text>
            <Text style={styles.detail}>{t("Submitted")} {new Date(item.submitted).toLocaleDateString(isFilipino ? "fil-PH" : "en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const useStyles = themed((colors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { width: "100%", maxWidth: 600, alignSelf: "center", padding: 18, paddingBottom: 48, gap: 14 },
  header: { gap: 6, marginBottom: 10 },
  heading: { fontFamily, fontSize: 28, fontWeight: "700", color: colors.text },
  card: { padding: 16, borderRadius: 18, borderWidth: 1, borderColor: colors.divider, gap: 6 },
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 4 },
  name: { fontFamily, fontSize: 17, fontWeight: "600", color: colors.text },
  badge: { fontFamily, fontSize: 13, fontWeight: "600", borderRadius: 12, overflow: "hidden", paddingHorizontal: 10, paddingVertical: 5 },
  reference: { fontFamily, fontWeight: "500", fontSize: 14, color: colors.text },
  detail: { fontFamily, fontSize: 14, color: colors.muted },
}));
