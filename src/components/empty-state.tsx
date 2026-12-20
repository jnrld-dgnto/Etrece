import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { darkColors, lightColors, fontFamily } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

export function EmptyState({
  title,
  message,
  icon,
}: {
  title: string;
  message: string;
  icon: number;
}) {
  const colors = usePalette();
  return (
    <View accessibilityLiveRegion="polite" style={styles.container}>
      <View style={[styles.iconFrame, colors.dark && styles.darkIconFrame]}>
        <Image source={icon} tintColor={colors.accent} style={styles.icon} />
      </View>
      <Text
        accessibilityRole="header"
        style={[styles.title, colors.dark && styles.darkText]}
      >
        {title}
      </Text>
      <Text style={[styles.message, colors.dark && styles.darkMuted]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", padding: 24, gap: 10 },
  iconFrame: {
    backgroundColor: lightColors.canvas,
    padding: 20,
    borderRadius: 40,
  },
  icon: { width: 36, height: 36 },
  title: {
    fontFamily,
    fontWeight: "700",
    fontSize: 20,
    color: lightColors.text,
    textAlign: "center",
  },
  message: {
    fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: lightColors.muted,
    textAlign: "center",
    maxWidth: 310,
  },

  darkIconFrame: { backgroundColor: darkColors.canvas },
  darkText: { color: darkColors.text },
  darkMuted: { color: darkColors.muted },
});
