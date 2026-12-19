import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { DashboardButton } from "@/components/dashboard-button";
import type { DashboardPanel } from "@/components/dashboard-sheet";
import { fontFamily } from "@/constants/theme";
import { useLanguage } from "@/hooks/use-language";
import { themed, usePalette } from "@/hooks/use-palette";

type Props = {
  showPanel: (panel: DashboardPanel) => void;
  showServices: () => void;
};

export function DashboardBanner({ showPanel, showServices }: Props) {
  const { t } = useLanguage();
  const { dashboard } = usePalette();
  const styles = useStyles();
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);
  const slides = [
    {
      title: t("City services"), action: t("View all services"), onPress: showServices,
      image: require("@/assets/images/onboarding.png"), color: dashboard.banner,
    },
    {
      title: t("My Requests"), action: t("View requests"), onPress: () => router.navigate("/requests"),
      image: require("@/assets/images/requests.png"), color: dashboard.lavender,
    },
    {
      title: t("Weather"), action: t("Weather details"), onPress: () => showPanel("weather"),
      image: require("@/assets/images/weather.png"), color: dashboard.sky,
    },
    {
      title: t("Emergency Hotlines"), action: t("View hotlines"), onPress: () => showPanel("hotlines"),
      image: require("@/assets/images/hotlines.png"), color: dashboard.rose,
    },
    {
      title: t("Profile"), action: t("Edit profile"), onPress: () => router.push("/edit-profile"),
      image: require("@/assets/images/dashboard/profile.svg"), color: dashboard.mint,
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
          {slides.map(({ title, action, onPress, image, color }, index) => (
            <DashboardButton
              key={title}
              onPress={onPress}
              accessibilityLabel={action}
              style={[styles.slide, { width, backgroundColor: color }]}
            >
              <View style={styles.copy}>
                <Text style={styles.brand}>eTrece</Text>
                <Text style={styles.title}>{title}</Text>
                <View style={styles.action}>
                  <Text style={styles.link}>{action}</Text>
                  <Image source={require("@/assets/images/dashboard/arrow-circle.svg")} tintColor={dashboard.accent} style={styles.arrow} />
                </View>
              </View>
              <Image
                source={image}
                contentFit="contain"
                accessible={false}
                style={index === 0 ? styles.hero : styles.art}
              />
            </DashboardButton>
          ))}
        </ScrollView>
      )}
      <View style={styles.dots}>
        {slides.map(({ title }, index) => (
          <View key={title} style={[styles.dot, page === index && styles.active]} />
        ))}
      </View>
    </View>
  );
}

const useStyles = themed(({ dashboard }) => StyleSheet.create({
  frame: { marginHorizontal: 16, minHeight: 136 },
  slide: {
    minHeight: 122, paddingVertical: 14, paddingLeft: 20, flexDirection: "row",
    alignItems: "center", justifyContent: "space-between", borderRadius: 10, overflow: "hidden",
  },
  copy: { width: "54%" },
  brand: { fontFamily, color: dashboard.accent, fontSize: 16, fontWeight: "700", letterSpacing: -0.7 },
  title: { fontFamily, color: dashboard.ink, fontSize: 18, fontWeight: "700", letterSpacing: -0.5 },
  action: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 10 },
  link: { fontFamily, color: dashboard.accent, fontSize: 12, fontWeight: "600", flexShrink: 1 },
  arrow: { width: 12, height: 12 },
  hero: { position: "absolute", width: "47%", maxWidth: 190, right: 0, top: 0, aspectRatio: 1 },
  art: { width: "38%", height: 92, marginRight: "4%" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 4, paddingTop: 7 },
  dot: { backgroundColor: dashboard.dot, width: 7, height: 7, borderRadius: 4 },
  active: { backgroundColor: dashboard.accent, width: 22 },
}));
