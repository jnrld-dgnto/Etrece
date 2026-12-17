import { StyleSheet, Text, View } from "react-native";

import { fontFamily } from "@/constants/theme";

export default function Settings() {
  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        Settings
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
