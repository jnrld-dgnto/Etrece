import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardBanner } from "@/components/dashboard-banner";
import { DashboardButton } from "@/components/dashboard-button";
import { DashboardSheet, type DashboardPanel } from "@/components/dashboard-sheet";
import { ResidentAvatar } from "@/components/resident-avatar";
import { weather } from "@/constants/dashboard";
import { categories } from "@/constants/service-categories";
import type { Category } from "@/constants/services";
import { fontFamily } from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { useLanguage } from "@/hooks/use-language";
import { themed, usePalette } from "@/hooks/use-palette";

const featured = [
  { category: "Civil Registry", image: require("@/assets/images/dashboard/registry-feature.svg") },
  { category: "Business", image: require("@/assets/images/dashboard/business-feature.svg") },
] as const;

const shortcuts = [...categories, ["View all", require("@/assets/images/dashboard/services.svg")]] as const;

function showServices(category: Category | "All" = "All") {
  router.navigate({ pathname: "/services", params: { category } });
}

function CityDate() {
  const { isFilipino } = useLanguage();
  const styles = useStyles();
  const locale = isFilipino ? "fil-PH" : "en-US";
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  const timeZone = "Asia/Manila";
  const day = now.toLocaleDateString(locale, { timeZone, weekday: "short" });
  const date = now.toLocaleDateString(locale, { timeZone, month: "short", day: "numeric", year: "numeric" });
  return <Text style={styles.meta}>{day} - {date}</Text>;
}

export default function Home() {
  const { t, isFilipino } = useLanguage();
  const styles = useStyles();
  const { dark, dashboard } = usePalette();
  const { profile } = useSession();
  const { width, fontScale } = useWindowDimensions();
  const available = Math.min(width, 580) / fontScale;
  const singleColumn = available < 330;
  const [sheet, setSheet] = useState<{ panel: DashboardPanel; visible: boolean }>({
    panel: "weather", visible: false,
  });
  function showPanel(panel: DashboardPanel) {
    setSheet({ panel, visible: true });
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <StatusBar style={dark ? "light" : "dark"} />
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, available < 310 && styles.stacked]}>
          <Text style={styles.logo}>eTrece</Text>
          <View style={styles.resident}>
            <View style={styles.greeting}>
              <Text accessibilityRole="header" style={styles.heading}>Mabuhay, {profile.name.split(/\s+/)[0]}!</Text>
              <Text style={styles.welcome}>{t("Welcome to eTrece")}</Text>
            </View>
            <DashboardButton accessibilityLabel={t("Profile")} hitSlop={9} onPress={() => router.navigate("/profile")}>
              <ResidentAvatar id={profile.avatar} size={32} />
            </DashboardButton>
          </View>
        </View>

        <View style={[styles.strip, singleColumn && styles.stacked]}>
          <View style={styles.location}>
            <Image source={require("@/assets/images/dashboard/sun.svg")} tintColor={dashboard.ink} style={styles.sun} />
            <Text style={styles.meta}>Brgy. {profile.barangay}, Trece Martires City</Text>
          </View>
          <CityDate />
        </View>
        <DashboardButton onPress={() => router.push("/search")} style={styles.search}>
          <Text style={styles.placeholder}>{t("Search city services")}</Text>
          <Image source={require("@/assets/images/dashboard/search.svg")} tintColor={dashboard.accent} style={styles.icon} />
        </DashboardButton>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.services}>
          {shortcuts.map(([label, source]) => (
            <DashboardButton
              key={label}
              accessibilityLabel={t(label === "View all" ? "View all services" : label)}
              onPress={() => showServices(label === "View all" ? "All" : label)}
              style={[styles.service, { minWidth: 72, maxWidth: Math.max(90, 90 * fontScale) }]}
            >
              <View style={styles.circle}>
                <Image source={source} tintColor={dark || label === "View all" ? dashboard.accent : undefined} style={styles.categoryIcon} />
              </View>
              <Text style={styles.caption}>{t(label)}</Text>
            </DashboardButton>
          ))}
        </ScrollView>

        <DashboardBanner showPanel={showPanel} showServices={showServices} />

        <View style={[styles.cards, singleColumn && styles.column]}>
          <DashboardButton onPress={() => showPanel("weather")} style={[styles.weather, !singleColumn && styles.half]}>
            <Image source={require("@/assets/images/dashboard/facets.svg")} style={StyleSheet.absoluteFill} accessible={false} />
            <Image source={require("@/assets/images/weather.png")} style={styles.weatherIcon} />
            <View>
              <Text style={styles.temperature}>{weather.temperature}</Text>
              <Text style={styles.city}>{weather.city}</Text>
              <Text style={styles.conditions}>{t(weather.conditions)}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.details}>{t("Weather details")}</Text>
              <Image source={require("@/assets/images/dashboard/arrow-circle.svg")} tintColor={dashboard.ink} style={styles.arrow} />
            </View>
          </DashboardButton>
          <View style={[styles.actions, !singleColumn && styles.half]}>
            <DashboardButton onPress={() => router.navigate("/requests")} style={[styles.action, styles.requests]}>
              <Text style={styles.label}>{t("My Requests")}</Text>
              <Image source={require("@/assets/images/requests.png")} style={styles.art} />
            </DashboardButton>
            <DashboardButton accessibilityLabel={t("Emergency Hotlines")} onPress={() => showPanel("hotlines")}
              style={[styles.action, styles.hotlines]}>
              <Text style={styles.label}>{isFilipino ? t("Emergency") : t("Emergency Hotlines")}</Text>
              <Image source={require("@/assets/images/hotlines.png")} style={styles.art} />
            </DashboardButton>
          </View>
        </View>

        <View style={styles.featured}>
          <View style={styles.sectionHeader}>
            <Text accessibilityRole="header" style={styles.title}>{t("Featured eTrece Services")}</Text>
            <DashboardButton accessibilityLabel={t("View all services")} hitSlop={12} onPress={() => showServices()}>
              <Text style={styles.link}>{t("View all")}</Text>
            </DashboardButton>
          </View>
          <View style={[styles.tiles, singleColumn && styles.column]}>
            {featured.map(({ category, image }) => (
              <DashboardButton key={category} onPress={() => showServices(category)}
                style={[styles.tile, !singleColumn && styles.half, { backgroundColor: category === "Business" ? dashboard.banner : dashboard.rose }]}>
                <Text style={styles.tileTitle}>{t(category)}</Text>
                <View style={styles.tileFooter}>
                  <Text style={styles.tileLink}>{t("View details")}  ➜</Text>
                  <Image source={image} style={styles.featureArt} />
                </View>
              </DashboardButton>
            ))}
          </View>
        </View>
      </ScrollView>
      <DashboardSheet {...sheet} onClose={() => setSheet({ ...sheet, visible: false })} />
    </SafeAreaView>
  );
}

const useStyles = themed(({ dashboard: d, surface, muted }) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: surface },
  page: { width: "100%", maxWidth: 580, alignSelf: "center", paddingTop: 16 },
  header: { marginHorizontal: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 48 },
  logo: { fontFamily, fontWeight: "700", fontSize: 29, letterSpacing: -1.6, color: d.accent },
  resident: { flexDirection: "row", alignItems: "center", gap: 9, flexShrink: 1 },
  greeting: { alignItems: "flex-end", flexShrink: 1, gap: 2 },
  heading: { fontFamily, color: d.accent, fontSize: 14, fontWeight: "700", textAlign: "right" },
  welcome: { fontFamily, color: muted, fontSize: 11.5, textAlign: "right" },
  strip: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 6, minHeight: 34,
    marginTop: 10, marginHorizontal: 16, paddingHorizontal: 7, paddingVertical: 6, backgroundColor: d.strip, borderRadius: 5,
  },
  location: { flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1 },
  sun: { width: 18, height: 18 },
  meta: { fontFamily, fontSize: 11, fontWeight: "500", color: d.ink, flexShrink: 1 },
  stacked: { flexDirection: "column", alignItems: "flex-start" },
  search: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8, marginHorizontal: 16,
    borderRadius: 8, borderWidth: 1, borderColor: d.line, paddingHorizontal: 15, paddingVertical: 12, minHeight: 56,
  },
  placeholder: { fontFamily, flexShrink: 1, fontSize: 14, color: muted },
  icon: { width: 22, height: 22 },
  services: { paddingHorizontal: 8, paddingTop: 24, paddingBottom: 22, flexGrow: 1, justifyContent: "space-between" },
  service: { alignItems: "center", gap: 12, paddingHorizontal: 3 },
  circle: { backgroundColor: d.soft, alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: 28 },
  categoryIcon: { width: 30, height: 30 },
  caption: { fontFamily, color: d.ink, fontWeight: "500", fontSize: 12, textAlign: "center" },
  cards: { flexDirection: "row", gap: 8, marginHorizontal: 16, marginVertical: 26 },
  column: { flexDirection: "column" },
  half: { width: "48%", flexGrow: 1 },
  weather: {
    backgroundColor: d.sky, borderRadius: 10, overflow: "hidden", padding: 16,
    minHeight: 192, justifyContent: "space-between", gap: 10,
  },
  weatherIcon: { width: 45, height: 45 },
  temperature: { fontFamily, color: d.ink, fontSize: 28, fontWeight: "700", letterSpacing: -1.2 },
  city: { fontFamily, color: d.ink, fontSize: 15, fontWeight: "600", letterSpacing: -0.35 },
  conditions: { fontFamily, marginTop: 4, fontSize: 12, color: muted },
  detailRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  details: { fontFamily, color: d.ink, fontSize: 12, fontWeight: "600", flexShrink: 1 },
  arrow: { width: 14, height: 14 },
  actions: { gap: 8 },
  action: {
    flexGrow: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    borderRadius: 10, paddingLeft: 14, paddingRight: 6, paddingVertical: 8, minHeight: 92,
  },
  requests: { backgroundColor: d.lavender },
  hotlines: { backgroundColor: d.mint },
  label: { fontFamily, color: d.ink, fontSize: 14, fontWeight: "600", flexShrink: 1, letterSpacing: -0.3 },
  art: { width: "44%", maxWidth: 76, aspectRatio: 1 },
  featured: { paddingHorizontal: 16, paddingTop: 22, paddingBottom: 48, backgroundColor: d.strip, gap: 12 },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 6, flexWrap: "wrap" },
  title: { fontFamily, fontSize: 16, color: d.ink, fontWeight: "600", letterSpacing: -0.4 },
  link: { fontFamily, fontSize: 13, fontWeight: "600", color: d.accent },
  tiles: { flexDirection: "row", gap: 8 },
  tile: { minHeight: 116, padding: 12, borderRadius: 9, justifyContent: "space-between" },
  tileTitle: { fontFamily, fontWeight: "600", fontSize: 16, color: d.ink },
  tileFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  tileLink: { fontFamily, fontSize: 11, color: d.ink, flexShrink: 1 },
  featureArt: { width: 52, height: 52 },
}));
