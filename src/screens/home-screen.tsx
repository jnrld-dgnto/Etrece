import { useSession } from "@/context/session-context";
import { themed, usePalette } from "@/hooks/use-palette";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardSheet, type DashboardPanel } from "@/components/dashboard-sheet";
import { weather } from "@/constants/dashboard";
import { categories } from "@/constants/service-categories";
import { fontFamily } from "@/constants/theme";

export default function Home() {
  const styles = useStyles();
  const colors = usePalette();
  const { profile } = useSession();
  const { width, height, fontScale } = useWindowDimensions();
  const [sheet, setSheet] = useState<{ panel: DashboardPanel; visible: boolean }>({
    panel: "weather",
    visible: false,
  });
  const compact = height < 760;
  const available = Math.min(width, 580) / fontScale;
  const singleColumn = available < 350;
  const stack = !singleColumn && available < 390;
  const diameter = Math.min(66, Math.floor((width - 68) / 5));

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <StatusBar style={colors.dark ? "light" : "dark"} />
      <ScrollView contentContainerStyle={[styles.page, { gap: compact ? 16 : 24 }]}>
        <View style={[styles.header, available < 305 && styles.stackedHeader]}>
          <Text style={styles.logo}><Text style={{ color: "#DA9200" }}>e</Text>Trece</Text>
          <View style={styles.greeting}>
            <Text accessibilityRole="header" style={styles.heading}>Mabuhay, {profile.name.split(/\s+/)[0]}!</Text>
            <View style={styles.inline}>
              <Image source={require("@/assets/images/dashboard/pin.svg")} tintColor={colors.accent} style={{ width: 15, height: 15 }} />
              <Text style={styles.location}>Brgy. {profile.barangay}, Trece Martires City</Text>
            </View>
          </View>
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.push("/search")}
          style={({ pressed }) => [styles.search, pressed && styles.pressed]}>
          <Image source={require("@/assets/images/dashboard/search.svg")} tintColor={colors.accent} style={styles.icon} />
          <Text style={styles.placeholder}>Search city services</Text>
        </Pressable>
        <View style={{ gap: 16 }}>
          <View style={styles.row}>
            <Text accessibilityRole="header" style={styles.title}>Services</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="View all services" hitSlop={10}
              onPress={() => router.navigate({ pathname: "/services", params: { category: "All" } })}>
              <Text style={styles.link}>View all  ›</Text>
            </Pressable>
          </View>
          <View style={styles.services}>
            {categories.map(([label, source]) => (
              <Pressable key={label} accessibilityRole="button"
                onPress={() => router.navigate({ pathname: "/services", params: { category: label } })}
                style={({ pressed }) => [styles.service, pressed && styles.pressed, available < 310 && { flexBasis: "33%" }]}>
                <View style={[styles.circle, { width: diameter, height: diameter }]}>
                  <Image source={source} style={{ width: "57%", height: "57%" }} />
                </View>
                <Text style={styles.caption}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={[styles.cards, singleColumn && { flexDirection: "column" }]}>
          <Pressable accessibilityRole="button" onPress={() => setSheet({ panel: "weather", visible: true })}
            style={({ pressed }) => [styles.weather, pressed && styles.pressed, singleColumn && { width: "100%" }]}>
            <Image source={require("@/assets/images/weather.png")} style={{ width: compact ? 70 : 88, aspectRatio: 1 }} />
            <View>
              <Text style={styles.temperature}>{weather.temperature}</Text>
              <Text style={styles.city}>{weather.city}</Text>
              <Text style={styles.conditions}>{weather.conditions}</Text>
            </View>
          </Pressable>
          <View style={[styles.actions, singleColumn && { width: "100%" }]}>
            <Pressable accessibilityRole="button" onPress={() => router.navigate("/requests")}
              style={({ pressed }) => [styles.action, stack && styles.stacked, pressed && styles.pressed, { backgroundColor: colors.requests }]}>
              <Text style={styles.label}>My Requests</Text>
              <Image source={require("@/assets/images/requests.png")} style={[styles.art, stack && { width: 54 }]} />
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setSheet({ panel: "hotlines", visible: true })}
              style={({ pressed }) => [styles.action, stack && styles.stacked, pressed && styles.pressed, { backgroundColor: colors.hotlines }]}>
              <Text style={styles.label}>Emergency Hotlines</Text>
              <Image source={require("@/assets/images/hotlines.png")} style={[styles.art, stack && { width: 54 }]} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <DashboardSheet {...sheet} onClose={() => setSheet({ ...sheet, visible: false })} />
    </SafeAreaView>
  );
}

const useStyles = themed((colors) => StyleSheet.create({
  pressed: { opacity: 0.6 },
  screen: { flex: 1, backgroundColor: colors.surface },
  page: { width: "100%", maxWidth: 580, alignSelf: "center", paddingHorizontal: 18, paddingTop: 12, paddingBottom: 38, flexGrow: 1 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" },
  inline: { flexDirection: "row", alignItems: "center", gap: 5 },
  logo: { fontFamily, fontWeight: "700", fontSize: 30, letterSpacing: -1.5, color: colors.accent },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingVertical: 6 },
  stackedHeader: { flexDirection: "column", alignItems: "stretch" },
  greeting: { alignItems: "flex-end", flexShrink: 1, gap: 4 },
  icon: { width: 24, height: 24 },
  heading: { fontFamily, color: colors.text, fontSize: 18, fontWeight: "700", letterSpacing: -0.4, textAlign: "right" },
  location: { fontFamily, color: colors.text, fontSize: 12, flexShrink: 1, textAlign: "right" },
  search: { flexDirection: "row", gap: 12, alignItems: "center", borderRadius: 15, borderWidth: 1, borderColor: colors.divider, padding: 14, backgroundColor: colors.field },
  placeholder: { fontFamily, flexShrink: 1, fontSize: 16, color: colors.muted },
  title: { fontFamily, color: colors.text, fontSize: 22, fontWeight: "700", letterSpacing: -0.6 },
  link: { fontFamily, fontSize: 15, fontWeight: "600", color: colors.accent },
  services: { flexDirection: "row", marginHorizontal: -6, flexWrap: "wrap" },
  service: { flexGrow: 1, flexBasis: "20%", alignItems: "center", gap: 9 },
  circle: { backgroundColor: "#E8F2FF", alignItems: "center", justifyContent: "center", borderRadius: 40 },
  caption: { fontFamily, color: colors.text, fontWeight: "500", fontSize: 13, textAlign: "center", width: "100%" },
  cards: { flexDirection: "row", gap: 10, flexGrow: 1, flexShrink: 0 },
  weather: { flexGrow: 1, width: "43%", backgroundColor: colors.weather, borderRadius: 20, padding: 16, justifyContent: "space-evenly", gap: 8 },
  temperature: { fontFamily, color: colors.text, fontSize: 36, fontWeight: "700", letterSpacing: -1.4 },
  city: { fontFamily, color: colors.text, fontSize: 17, fontWeight: "700" },
  conditions: { fontFamily, marginTop: 5, fontSize: 14, color: colors.muted },
  actions: { flexGrow: 1, width: "53%", gap: 10 },
  action: { flexGrow: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderRadius: 20, padding: 12, minHeight: 98 },
  stacked: { flexDirection: "column-reverse", gap: 4, justifyContent: "center" },
  label: { fontFamily, color: colors.text, fontSize: 15, fontWeight: "700", flexShrink: 1, letterSpacing: -0.4 },
  art: { width: "36%", maxWidth: 86, aspectRatio: 1 },
}));
