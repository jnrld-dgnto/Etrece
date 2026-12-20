import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { fontFamily } from "@/constants/theme";
import { themed, usePalette } from "@/hooks/use-palette";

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
  const styles = useStyles();
  return (
    <View accessibilityLiveRegion="polite" style={styles.container}>
      <View style={styles.iconFrame}>
        <Image source={icon} tintColor={colors.accent} style={styles.icon} />
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    container: { alignItems: "center", padding: 24, gap: 10 },
    iconFrame: {
      backgroundColor: colors.canvas,
      padding: 20,
      borderRadius: 40,
    },
    icon: { width: 36, height: 36 },
    title: {
      fontFamily,
      fontWeight: "700",
      fontSize: 20,
      color: colors.text,
      textAlign: "center",
    },
    message: {
      fontFamily,
      fontSize: 15,
      lineHeight: 22,
      color: colors.muted,
      textAlign: "center",
      maxWidth: 310,
    },
  }),
);
