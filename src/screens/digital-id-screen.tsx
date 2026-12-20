import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { darkColors, lightColors } from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

export default function DigitalId() {
  const { dark } = usePalette();
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.screen, dark && styles.darkSurface]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <EmptyState
          title="Digital ID"
          message="Coming soon"
          icon={require("@/assets/images/dashboard/id.svg")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: lightColors.surface },
  content: { flexGrow: 1, justifyContent: "center" },

  darkSurface: { backgroundColor: darkColors.surface },
});
