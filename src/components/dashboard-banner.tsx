import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { DashboardPanel } from "@/components/dashboard-sheet";
import { darkColors, lightColors, fontFamily } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

type Props = {
  showPanel: (panel: DashboardPanel) => void;
  showServices: () => void;
};

export function DashboardBanner({ showPanel, showServices }: Props) {
  const { dark, dashboard } = usePalette();
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);
  const slides = [
    {
      title: "City services",
      action: "View all services",
      onPress: showServices,
      image: require("@/assets/images/onboarding.png"),
      background: dark ? styles.darkBanner : styles.banner,
    },
    {
      title: "My Requests",
      action: "View requests",
      onPress: () => router.navigate("/requests"),
      image: require("@/assets/images/requests.png"),
      background: dark ? styles.darkLavender : styles.lavender,
    },
    {
      title: "Weather",
      action: "Weather details",
      onPress: () => showPanel("weather"),
      image: require("@/assets/images/weather.png"),
      background: dark ? styles.darkSky : styles.sky,
    },
    {
      title: "Emergency Hotlines",
      action: "View hotlines",
      onPress: () => showPanel("hotlines"),
      image: require("@/assets/images/hotlines.png"),
      background: dark ? styles.darkRose : styles.rose,
    },
    {
      title: "Profile",
      action: "Edit profile",
      onPress: () => router.push("/edit-profile"),
      image: require("@/assets/images/dashboard/profile.svg"),
      background: dark ? styles.darkMint : styles.mint,
    },
  ];

  return (
    <View
      style={styles.frame}
      onLayout={({ nativeEvent }) => {
        if (nativeEvent.layout.width !== width) {
          setWidth(nativeEvent.layout.width);
          setPage(0);
        }
      }}
    >
      {width > 0 && (
        <ScrollView
          key={width}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={32}
          onScroll={({ nativeEvent }) => {
            const index = Math.round(nativeEvent.contentOffset.x / width);
            setPage(Math.max(0, Math.min(index, slides.length - 1)));
          }}
        >
          {slides.map(
            ({ title, action, onPress, image, background }, index) => (
              <Pressable
                accessibilityRole="button"
                key={title}
                onPress={onPress}
                accessibilityLabel={action}
                style={({ pressed }) => [
                  styles.slide,
                  background,
                  { width },
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.copy}>
                  <Text style={[styles.brand, dark && styles.darkAccent]}>
                    eTrece
                  </Text>
                  <Text style={[styles.title, dark && styles.darkInk]}>
                    {title}
                  </Text>
                  <View style={styles.action}>
                    <Text style={[styles.link, dark && styles.darkAccent]}>
                      {action}
                    </Text>
                    <Image
                      source={require("@/assets/images/dashboard/arrow-circle.svg")}
                      tintColor={dashboard.accent}
                      style={styles.arrow}
                    />
                  </View>
                </View>
                <Image
                  source={image}
                  contentFit="contain"
                  accessible={false}
                  style={index === 0 ? styles.hero : styles.art}
                />
              </Pressable>
            ),
          )}
        </ScrollView>
      )}
      <View style={styles.dots}>
        {slides.map(({ title }, index) => (
          <View
            key={title}
            style={[
              styles.dot,
              dark && styles.darkDot,
              page === index && [styles.active, dark && styles.darkActive],
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.75 },
  frame: { marginHorizontal: 16, minHeight: 136 },
  slide: {
    minHeight: 122,
    paddingVertical: 14,
    paddingLeft: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 10,
    overflow: "hidden",
  },
  banner: { backgroundColor: lightColors.dashboard.banner },
  lavender: { backgroundColor: lightColors.dashboard.lavender },
  sky: { backgroundColor: lightColors.dashboard.sky },
  rose: { backgroundColor: lightColors.dashboard.rose },
  mint: { backgroundColor: lightColors.dashboard.mint },
  copy: { width: "54%" },
  brand: {
    fontFamily,
    color: lightColors.dashboard.accent,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: -0.7,
  },
  title: {
    fontFamily,
    color: lightColors.dashboard.ink,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  action: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 10 },
  link: {
    fontFamily,
    color: lightColors.dashboard.accent,
    fontSize: 12,
    fontWeight: "600",
    flexShrink: 1,
  },
  arrow: { width: 12, height: 12 },
  hero: {
    position: "absolute",
    width: "47%",
    maxWidth: 190,
    right: 0,
    top: 0,
    aspectRatio: 1,
  },
  art: { width: "38%", height: 92, marginRight: "4%" },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
    paddingTop: 7,
  },
  dot: {
    backgroundColor: lightColors.dashboard.dot,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  active: { backgroundColor: lightColors.dashboard.accent, width: 22 },

  darkBanner: { backgroundColor: darkColors.dashboard.banner },
  darkLavender: { backgroundColor: darkColors.dashboard.lavender },
  darkSky: { backgroundColor: darkColors.dashboard.sky },
  darkRose: { backgroundColor: darkColors.dashboard.rose },
  darkMint: { backgroundColor: darkColors.dashboard.mint },
  darkAccent: { color: darkColors.dashboard.accent },
  darkInk: { color: darkColors.dashboard.ink },
  darkDot: { backgroundColor: darkColors.dashboard.dot },
  darkActive: { backgroundColor: darkColors.dashboard.accent },
});
