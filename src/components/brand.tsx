import { StyleSheet, View } from "react-native";

import { colors } from "@/constants/theme";

export function Brand({ color = colors.text }: { color?: string }) {
  return (
    <View style={styles.brand}>
      <View style={styles.mark}>
        <View style={styles.bar} />
        <View style={[styles.bar, { width: "70%" }]} />
        <View style={styles.bar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  mark: {
    width: 60,
    height: 60,
    backgroundColor: colors.accent,
    borderRadius: 13,
    justifyContent: "center",
    paddingHorizontal: 10,
    gap: 4,
  },
  bar: { backgroundColor: "white", height: 7, borderRadius: 2 },
  wordmark: { fontWeight: "700", fontSize: 23, letterSpacing: -0.8 },
});
