import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { themed } from "@/hooks/use-palette";

export default function DigitalId() {
  const styles = useStyles();
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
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

const useStyles = themed((colors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.surface },
    content: { flexGrow: 1, justifyContent: "center" },
  }),
);
