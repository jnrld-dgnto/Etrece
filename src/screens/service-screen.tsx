import { themed } from "@/hooks/use-palette";
import { useLocalSearchParams } from "expo-router";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "@/components/empty-state";
import { services } from "@/constants/services";
import { buttonStyles, fontFamily } from "@/constants/theme";

export default function ServiceDetails() {
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const service = services.find((entry) => entry.id === id);
  if (!service) {
    return <EmptyState title="Service unavailable" message="This service is not currently listed."
      icon={require("@/assets/images/dashboard/services.svg")} />;
  }
  const sections = [
    ["Requirements", service.requirements.map((text) => "• " + text).join("\n")],
    ["Fees", service.fees],
    ["Processing time", service.processingTime],
    ["How to apply", service.instructions],
  ];

  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>{service.name}</Text>
        <Text style={styles.body}>{service.description}</Text>
        {sections.map(([label, text]) => (
          <View key={label} style={{ gap: 6 }}>
            <Text accessibilityRole="header" style={styles.label}>{label}</Text>
            <Text style={styles.body}>{text}</Text>
          </View>
        ))}
        <Pressable accessibilityRole="button"
          onPress={() => Alert.alert("Coming soon", "Online applications are not available yet.")}
          style={({ pressed }) => [buttonStyles.button, pressed && buttonStyles.pressed]}>
          <Text style={buttonStyles.label}>Apply Now</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = themed((colors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { gap: 20, padding: 20, maxWidth: 600, width: "100%", alignSelf: "center" },
  title: { fontFamily, fontWeight: "700", color: colors.text, fontSize: 26 },
  label: { fontFamily, fontWeight: "600", color: colors.text, fontSize: 18 },
  body: { fontFamily, color: colors.muted, fontSize: 16, lineHeight: 24 },
}));
