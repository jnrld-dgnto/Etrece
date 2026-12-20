import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DashboardBanner } from "@/components/dashboard-banner";
import {
  DashboardSheet,
  type DashboardPanel,
} from "@/components/dashboard-sheet";
import { ResidentAvatar } from "@/components/resident-avatar";
import { fontFamily, sizing } from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { themed, usePalette } from "@/hooks/use-palette";

const weather = {
  city: "Trece Martires City",
  temperature: "29°C",
  conditions: "Partly cloudy",
  humidity: "76%",
  rainChance: "35%",
  windSpeed: "12 km/h",
} as const;

// Fictional, non-working NANPA numbers. Never route demo actions to real responders.
const demoHotlines = [
  { name: "Ambulance", number: "+1 202 555 0101" },
  { name: "Fire department", number: "+1 202 555 0102" },
  { name: "Police", number: "+1 202 555 0103" },
] as const;

const featured = [
  {
    category: "Civil Registry",
    image: require("@/assets/images/dashboard/registry-feature.svg"),
  },
  {
    category: "Business",
    image: require("@/assets/images/dashboard/business-feature.svg"),
  },
] as const;

const shortcuts = [
  ["Health", require("@/assets/images/dashboard/health.svg")],
  ["Civil Registry", require("@/assets/images/dashboard/registry.svg")],
  ["Business", require("@/assets/images/dashboard/business.svg")],
  ["Taxes", require("@/assets/images/dashboard/taxes.svg")],
  ["Welfare", require("@/assets/images/dashboard/welfare.svg")],
  ["View all", require("@/assets/images/dashboard/services.svg")],
] as const;

type Category = Exclude<(typeof shortcuts)[number][0], "View all">;

function showServices(category: Category | "All" = "All") {
  router.navigate({ pathname: "/services", params: { category } });
}

function CityDate() {
  const styles = useStyles();
  const locale = "en-US";
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  const timeZone = "Asia/Manila";
  const day = now.toLocaleDateString(locale, { timeZone, weekday: "short" });
  const date = now.toLocaleDateString(locale, {
    timeZone,
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return (
    <Text style={styles.meta}>
      {day} - {date}
    </Text>
  );
}

export default function Home() {
  const styles = useStyles();
  const { dark, dashboard } = usePalette();
  const { profile, session } = useSession();
  const { width, fontScale } = useWindowDimensions();
  const shortcutSize = { maxWidth: Math.max(90, 90 * fontScale) };
  const available = Math.min(width, sizing.pageWidth) / fontScale;
  const singleColumn = available < 330;
  const [sheet, setSheet] = useState<{
    panel: DashboardPanel;
    visible: boolean;
  }>({
    panel: "weather",
    visible: false,
  });
  function showPanel(panel: DashboardPanel) {
    setSheet({ panel, visible: true });
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <StatusBar style={dark ? "light" : "dark"} />
      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, available < 310 && styles.stacked]}>
          <Text style={styles.logo}>eTrece</Text>
          <View style={styles.resident}>
            <View style={styles.greeting}>
              <Text accessibilityRole="header" style={styles.heading}>
                Hello, {session}!
              </Text>
              <Text style={styles.welcome}>Welcome to eTrece</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Profile"
              hitSlop={9}
              onPress={() => router.navigate("/profile")}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <ResidentAvatar id={profile.avatar} size={32} />
            </Pressable>
          </View>
        </View>

        <View style={[styles.strip, singleColumn && styles.stacked]}>
          <View style={styles.location}>
            <Image
              source={require("@/assets/images/dashboard/sun.svg")}
              tintColor={dashboard.ink}
              style={styles.sun}
            />
            {profile.barangay ? (
              <Text style={styles.meta}>
                Brgy. {profile.barangay}, Trece Martires City
              </Text>
            ) : (
              <Pressable
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => router.push("/edit-profile")}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.link}>Set your location</Text>
              </Pressable>
            )}
          </View>
          <CityDate />
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/search")}
          style={({ pressed }) => [styles.search, pressed && styles.pressed]}
        >
          <Text style={styles.placeholder}>Search city services</Text>
          <Image
            source={require("@/assets/images/dashboard/search.svg")}
            tintColor={dashboard.accent}
            style={styles.icon}
          />
        </Pressable>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.services}
        >
          {shortcuts.map(([label, source]) => (
            <Pressable
              accessibilityRole="button"
              key={label}
              accessibilityLabel={
                label === "View all" ? "View all services" : label
              }
              onPress={() => showServices(label === "View all" ? "All" : label)}
              style={({ pressed }) => [
                styles.service,
                shortcutSize,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.circle}>
                <Image
                  source={source}
                  tintColor={
                    dark || label === "View all" ? dashboard.accent : undefined
                  }
                  style={styles.categoryIcon}
                />
              </View>
              <Text style={styles.caption}>{label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <DashboardBanner showPanel={showPanel} showServices={showServices} />

        <View style={[styles.cards, singleColumn && styles.column]}>
          <Pressable
            accessibilityRole="button"
            onPress={() => showPanel("weather")}
            style={({ pressed }) => [
              styles.weather,
              !singleColumn && styles.half,
              pressed && styles.pressed,
            ]}
          >
            <Image
              source={require("@/assets/images/dashboard/facets.svg")}
              style={StyleSheet.absoluteFill}
              accessible={false}
            />
            <Image
              source={require("@/assets/images/weather.png")}
              style={styles.weatherIcon}
            />
            <View>
              <Text style={styles.temperature}>{weather.temperature}</Text>
              <Text style={styles.city}>{weather.city}</Text>
              <Text style={styles.conditions}>{weather.conditions}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.details}>Weather details</Text>
              <Image
                source={require("@/assets/images/dashboard/arrow-circle.svg")}
                tintColor={dashboard.ink}
                style={styles.arrow}
              />
            </View>
          </Pressable>
          <View style={[styles.actions, !singleColumn && styles.half]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/requests")}
              style={({ pressed }) => [
                styles.action,
                styles.requests,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.label}>My Requests</Text>
              <Image
                source={require("@/assets/images/requests.png")}
                style={styles.art}
              />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Emergency Hotlines"
              onPress={() => showPanel("hotlines")}
              style={({ pressed }) => [
                styles.action,
                styles.hotlines,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.label}>Emergency Hotlines</Text>
              <Image
                source={require("@/assets/images/hotlines.png")}
                style={styles.art}
              />
            </Pressable>
          </View>
        </View>

        <View style={styles.featured}>
          <View style={styles.sectionHeader}>
            <Text accessibilityRole="header" style={styles.title}>
              Featured eTrece Services
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="View all services"
              hitSlop={12}
              onPress={() => showServices()}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.link}>View all</Text>
            </Pressable>
          </View>
          <View style={[styles.tiles, singleColumn && styles.column]}>
            {featured.map(({ category, image }) => (
              <Pressable
                accessibilityRole="button"
                key={category}
                onPress={() => showServices(category)}
                style={({ pressed }) => [
                  styles.tile,
                  !singleColumn && styles.half,
                  category === "Business" ? styles.business : styles.registry,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.tileTitle}>{category}</Text>
                <View style={styles.tileFooter}>
                  <Text style={styles.tileLink}>View details ➜</Text>
                  <Image source={image} style={styles.featureArt} />
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
      <DashboardSheet
        {...sheet}
        weather={weather}
        hotlines={demoHotlines}
        onClose={() => setSheet({ ...sheet, visible: false })}
      />
    </SafeAreaView>
  );
}

const useStyles = themed(({ dashboard: d, surface, muted }) =>
  StyleSheet.create({
    pressed: { opacity: 0.75 },
    screen: { flex: 1, backgroundColor: surface },
    page: {
      width: "100%",
      maxWidth: sizing.pageWidth,
      alignSelf: "center",
      paddingTop: 16,
    },
    header: {
      marginHorizontal: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      minHeight: 48,
    },
    logo: {
      fontFamily,
      fontWeight: "700",
      fontSize: 29,
      letterSpacing: -1.6,
      color: d.accent,
    },
    resident: {
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
      flexShrink: 1,
    },
    greeting: { alignItems: "flex-end", flexShrink: 1, gap: 2 },
    heading: {
      fontFamily,
      color: d.accent,
      fontSize: 14,
      fontWeight: "700",
      textAlign: "right",
    },
    welcome: { fontFamily, color: muted, fontSize: 11.5, textAlign: "right" },
    strip: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 6,
      minHeight: 34,
      marginTop: 10,
      marginHorizontal: 16,
      paddingHorizontal: 7,
      paddingVertical: 6,
      backgroundColor: d.strip,
      borderRadius: 5,
    },
    location: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      flexShrink: 1,
    },
    sun: { width: 18, height: 18 },
    meta: {
      fontFamily,
      fontSize: 11,
      fontWeight: "500",
      color: d.ink,
      flexShrink: 1,
    },
    stacked: { flexDirection: "column", alignItems: "flex-start" },
    search: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 8,
      marginHorizontal: 16,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: d.line,
      paddingHorizontal: 15,
      paddingVertical: 12,
      minHeight: 56,
    },
    placeholder: { fontFamily, flexShrink: 1, fontSize: 14, color: muted },
    icon: { width: 22, height: 22 },
    services: {
      paddingHorizontal: 8,
      paddingTop: 24,
      paddingBottom: 22,
      flexGrow: 1,
      justifyContent: "space-between",
    },
    service: {
      minWidth: 72,
      alignItems: "center",
      gap: 12,
      paddingHorizontal: 3,
    },
    circle: {
      backgroundColor: d.soft,
      alignItems: "center",
      justifyContent: "center",
      width: 56,
      height: 56,
      borderRadius: 28,
    },
    categoryIcon: { width: 30, height: 30 },
    caption: {
      fontFamily,
      color: d.ink,
      fontWeight: "500",
      fontSize: 12,
      textAlign: "center",
    },
    cards: {
      flexDirection: "row",
      gap: 8,
      marginHorizontal: 16,
      marginVertical: 26,
    },
    column: { flexDirection: "column" },
    half: { width: "48%", flexGrow: 1 },
    weather: {
      backgroundColor: d.sky,
      borderRadius: 10,
      overflow: "hidden",
      padding: 16,
      minHeight: 192,
      justifyContent: "space-between",
      gap: 10,
    },
    weatherIcon: { width: 45, height: 45 },
    temperature: {
      fontFamily,
      color: d.ink,
      fontSize: 28,
      fontWeight: "700",
      letterSpacing: -1.2,
    },
    city: {
      fontFamily,
      color: d.ink,
      fontSize: 15,
      fontWeight: "600",
      letterSpacing: -0.35,
    },
    conditions: { fontFamily, marginTop: 4, fontSize: 12, color: muted },
    detailRow: { flexDirection: "row", alignItems: "center", gap: 6 },
    details: {
      fontFamily,
      color: d.ink,
      fontSize: 12,
      fontWeight: "600",
      flexShrink: 1,
    },
    arrow: { width: 14, height: 14 },
    actions: { gap: 8 },
    action: {
      flexGrow: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderRadius: 10,
      paddingLeft: 14,
      paddingRight: 6,
      paddingVertical: 8,
      minHeight: 92,
    },
    requests: { backgroundColor: d.lavender },
    hotlines: { backgroundColor: d.mint },
    label: {
      fontFamily,
      color: d.ink,
      fontSize: 14,
      fontWeight: "600",
      flexShrink: 1,
      letterSpacing: -0.3,
    },
    art: { width: "44%", maxWidth: 76, aspectRatio: 1 },
    featured: {
      paddingHorizontal: 16,
      paddingTop: 22,
      paddingBottom: 48,
      backgroundColor: d.strip,
      gap: 12,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 6,
      flexWrap: "wrap",
    },
    title: {
      fontFamily,
      fontSize: 16,
      color: d.ink,
      fontWeight: "600",
      letterSpacing: -0.4,
    },
    link: { fontFamily, fontSize: 13, fontWeight: "600", color: d.accent },
    tiles: { flexDirection: "row", gap: 8 },
    tile: {
      minHeight: 116,
      padding: 12,
      borderRadius: 9,
      justifyContent: "space-between",
    },
    business: { backgroundColor: d.banner },
    registry: { backgroundColor: d.rose },
    tileTitle: { fontFamily, fontWeight: "600", fontSize: 16, color: d.ink },
    tileFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
    },
    tileLink: { fontFamily, fontSize: 11, color: d.ink, flexShrink: 1 },
    featureArt: { width: 52, height: 52 },
  }),
);
