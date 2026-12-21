import { Image } from "expo-image";
import { Tabs } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { darkColors, lightColors, fontFamily } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

const tabs = [
  {
    label: "Home",
    icon: require("@/assets/images/dashboard/home.svg"),
    route: "index",
  },
  {
    label: "Services",
    icon: require("@/assets/images/dashboard/services.svg"),
    route: "services",
  },
  {
    label: "Digital ID",
    icon: require("@/assets/images/dashboard/id.svg"),
    route: "digital-id",
  },
  {
    label: "Requests",
    icon: require("@/assets/images/dashboard/list.svg"),
    route: "requests",
  },
  {
    label: "Profile",
    icon: require("@/assets/images/dashboard/profile.svg"),
    route: "profile",
  },
] as const;

export default function TabLayout() {
  const { dark } = usePalette();
  const inactive = dark ? styles.darkInactive : styles.inactive;

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigateToTab }) => (
        <SafeAreaView
          edges={["bottom", "left", "right"]}
          style={[styles.bar, dark && styles.darkBar]}
        >
          {tabs.map(({ label, icon, route }) => {
            const target = state.routes.find((item) => item.name === route);
            const selected = state.routes[state.index].key === target?.key;
            const raised = route === "digital-id";
            const labelStyle = selected || raised ? styles.active : inactive;
            return (
              <Pressable
                key={label}
                accessibilityRole="tab"
                accessibilityLabel={label}
                aria-selected={selected}
                disabled={!target}
                onPress={() => target && navigateToTab(target.key)}
                style={({ pressed }) => [
                  styles.tab,
                  !raised && pressed && styles.pressed,
                ]}
              >
                {({ pressed }) => (
                  <>
                    <View
                      style={
                        raised
                          ? [styles.raised, pressed && styles.raisedPressed]
                          : styles.normal
                      }
                    >
                      <Image
                        source={icon}
                        tintColor={
                          raised ? lightColors.surface : labelStyle.color
                        }
                        style={styles.icon}
                      />
                    </View>
                    <Text
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.75}
                      style={[styles.caption, labelStyle]}
                    >
                      {label}
                    </Text>
                  </>
                )}
              </Pressable>
            );
          })}
        </SafeAreaView>
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="services" />
      <Tabs.Screen name="digital-id" />
      <Tabs.Screen name="requests" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: lightColors.surface,
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: lightColors.divider,
  },
  tab: { flex: 1, alignItems: "center", paddingBottom: 9, gap: 4 },
  pressed: { opacity: 0.65 },
  active: { color: lightColors.accent },
  inactive: { color: lightColors.muted },
  normal: { marginTop: 11, width: 25, height: 25 },
  raised: {
    marginTop: -22,
    width: 58,
    height: 58,
    backgroundColor: lightColors.accent,
    borderRadius: 29,
    padding: 14,
    boxShadow: `0 4px 10px ${lightColors.accent}33`,
  },
  raisedPressed: { backgroundColor: lightColors.accentPressed },
  icon: { width: "100%", height: "100%" },
  caption: { fontFamily, fontSize: 12, fontWeight: "600", textAlign: "center" },

  darkBar: {
    backgroundColor: darkColors.surface,
    borderTopColor: darkColors.divider,
  },
  darkInactive: { color: darkColors.muted },
});
