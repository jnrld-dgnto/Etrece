import { usePalette } from "@/hooks/use-palette";
import { StyleSheet, Text, View } from "react-native";

import { fontFamily } from "@/constants/theme";

export default function About() {
  const colors = usePalette();
  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
        About
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontFamily, fontSize: 24, fontWeight: "700" },
});
