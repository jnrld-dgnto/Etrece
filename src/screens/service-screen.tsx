import { Button, Host } from "@expo/ui";
import { useLocalSearchParams } from "expo-router";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/empty-state";
import { fontFamily, sizing } from "@/constants/theme";
import { themed, usePalette } from "@/hooks/use-palette";

import { services } from "./services-screen";

export default function ServiceDetails() {
  const styles = useStyles();
  const { dark, accent } = usePalette();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const service = services.find((entry) => entry.id === id);
  if (!service) {
    return (
      <EmptyState
        title="Service unavailable"
        message="This service is not currently listed."
        icon={require("@/assets/images/dashboard/services.svg")}
      />
    );
  }
  const sections = [
    [
      "Requirements",
      service.requirements.map((text) => "• " + text).join("\n"),
    ],
    ["Fees", service.fees],
    ["Processing time", service.processingTime],
    ["How to apply", service.instructions],
  ];

  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {service.name}
        </Text>
        <Text style={styles.body}>{service.description}</Text>
        {sections.map(([label, text]) => (
          <View key={label} style={styles.section}>
            <Text accessibilityRole="header" style={styles.label}>
              {label}
            </Text>
            <Text style={styles.body}>{text}</Text>
          </View>
        ))}
        <Host
          matchContents={{ vertical: true }}
          colorScheme={dark ? "dark" : "light"}
          seedColor={accent}
          ignoreSafeArea="all"
        >
          <Button
            label="Apply Now"
            onPress={() =>
              Alert.alert(
                "Coming soon",
                "Online applications are not available yet.",
              )
            }
            style={styles.apply}
          />
        </Host>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    section: { gap: 6 },
    apply: { width: "100%" as const, height: sizing.controlHeight },
    screen: { flex: 1, backgroundColor: colors.surface },
    content: {
      gap: 20,
      padding: 20,
      maxWidth: 600,
      width: "100%",
      alignSelf: "center",
    },
    title: { fontFamily, fontWeight: "700", color: colors.text, fontSize: 26 },
    label: { fontFamily, fontWeight: "600", color: colors.text, fontSize: 18 },
    body: { fontFamily, color: colors.muted, fontSize: 16, lineHeight: 24 },
  }),
);
