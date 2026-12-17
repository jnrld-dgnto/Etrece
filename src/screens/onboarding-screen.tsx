import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { buttonStyles, colors, fontFamily } from "@/constants/theme";

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Image
            source={require("@/assets/images/onboarding.png")}
            contentFit="contain"
            style={styles.art}
            accessible={false}
          />
          <Text accessibilityRole="header" style={styles.heading}>
            Welcome back
          </Text>
          <Text style={styles.description}>
            Access city services anytime, anywhere.
          </Text>
        </View>
        <Pressable
          testID="Get Started"
          accessibilityRole="button"
          onPress={() => router.push("/sign-in")}
          style={({ pressed }) => [
            buttonStyles.button,
            pressed && buttonStyles.pressed,
          ]}
        >
          <Text style={buttonStyles.label}>Get Started</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { flexGrow: 1, padding: 24 },
  hero: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 28,
    gap: 12,
  },
  art: { width: "100%", maxWidth: 400, aspectRatio: 1, marginBottom: 16 },
  heading: {
    fontFamily,
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -1,
    textAlign: "center",
    color: colors.text,
  },
  description: {
    maxWidth: 280,
    color: colors.muted,
    fontFamily,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
});
