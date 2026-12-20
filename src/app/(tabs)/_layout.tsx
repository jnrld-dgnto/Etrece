import { Image } from "expo-image";
import { Tabs } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { fontFamily } from "@/constants/theme";
import { themed, usePalette } from "@/hooks/use-palette";

const tabs = [
  { label: "Home", icon: require("@/assets/images/dashboard/home.svg"), route: "index" },
  { label: "Services", icon: require("@/assets/images/dashboard/services.svg"), route: "services" },
  { label: "Digital ID", icon: require("@/assets/images/dashboard/id.svg"), route: "digital-id" },
  { label: "Requests", icon: require("@/assets/images/dashboard/list.svg"), route: "requests" },
  { label: "Profile", icon: require("@/assets/images/dashboard/profile.svg"), route: "profile" },
] as const;

export default function TabLayout() {
  const colors = usePalette();
  const styles = useStyles();
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigateToTab }) => (
        <SafeAreaView edges={["bottom", "left", "right"]} style={styles.bar}>
          {tabs.map(({ label, icon, route }) => {
            const target = state.routes.find((item) => item.name === route);
            const selected = state.routes[state.index].key === target?.key;
            const raised = route === "digital-id";
            const color = selected || raised ? colors.accent : colors.muted;
            return (
              <Pressable
                key={label}
                accessibilityRole="tab"
                accessibilityLabel={label}
                aria-selected={selected}
                disabled={!target}
                onPress={() => target && navigateToTab(target.key)}
                style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
              >
                <View style={raised ? styles.raised : styles.normal}>
                  <Image source={icon} tintColor={raised ? "white" : color} style={styles.icon} />
                </View>
                <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} style={[styles.caption, selected || raised ? styles.active : styles.inactive]}>{label}</Text>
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

const useStyles = themed((colors) => StyleSheet.create({
  bar: { backgroundColor: colors.surface, flexDirection: "row", borderTopWidth: 1, borderTopColor: colors.divider },
  tab: { flex: 1, alignItems: "center", paddingBottom: 9, gap: 4 },
  pressed: { opacity: 0.65 },
  active: { color: colors.accent },
  inactive: { color: colors.muted },
  normal: { marginTop: 11, width: 25, height: 25 },
  raised: { marginTop: -22, width: 58, height: 58, backgroundColor: "#155BD6", borderRadius: 29, padding: 14, boxShadow: "0 4px 10px #155BD633" },
  icon: { width: "100%", height: "100%" },
  caption: { fontFamily, fontSize: 12, fontWeight: "600", textAlign: "center" },
}));
