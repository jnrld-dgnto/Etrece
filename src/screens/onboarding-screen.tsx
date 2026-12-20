import { Button, Host } from "@expo/ui";
import { Image } from "expo-image";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, fontFamily, sizing } from "@/constants/theme";

export default function Onboarding() {
  const { height } = useWindowDimensions();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <SafeAreaView
        edges={["top"]}
        style={[styles.hero, { height: height * 0.58 }]}
      >
        <Image
          source={require("@/assets/images/onboarding-sky.svg")}
          contentFit="fill"
          style={StyleSheet.absoluteFill}
          accessible={false}
        />
        <Image
          source={require("@/assets/images/onboarding.png")}
          contentFit="contain"
          style={styles.art}
          accessible={false}
        />
      </SafeAreaView>
      <SafeAreaView edges={["left", "right", "bottom"]} style={styles.body}>
        <View style={styles.copy}>
          <Text accessibilityRole="header" style={styles.heading}>
            Your city services, all in one place.
          </Text>
          <Text style={styles.description}>
            Access government services anytime, anywhere.
          </Text>
        </View>
        <Host
          matchContents={{ vertical: true }}
          ignoreSafeArea="all"
          colorScheme="light"
          seedColor={colors.accent}
        >
          <Button
            testID="Get Started"
            label="Get Started"
            onPress={() => router.push("/sign-in")}
            style={styles.action}
          />
        </Host>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { flexGrow: 1 },
  hero: {
    backgroundColor: colors.accent,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
    alignItems: "center",
  },
  art: { flex: 1, width: "94%", maxWidth: 560 },
  body: {
    flexGrow: 1,
    width: "100%",
    maxWidth: sizing.formWidth,
    alignSelf: "center",
    justifyContent: "center",
    padding: 22,
    gap: 12,
  },
  copy: { gap: 12 },
  heading: {
    fontFamily,
    fontSize: 32,
    lineHeight: 41,
    fontWeight: "700",
    letterSpacing: -1,
    color: colors.text,
  },
  description: {
    maxWidth: 280,
    color: colors.muted,
    fontFamily,
    fontSize: 16,
    lineHeight: 24,
  },
  action: {
    width: "100%" as const,
    height: sizing.controlHeight,
    borderRadius: sizing.controlRadius,
  },
});
