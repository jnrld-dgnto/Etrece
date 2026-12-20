import Constants from "expo-constants";
import * as Linking from "expo-linking";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, ReduceMotion } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  darkColors,
  lightColors,
  fontFamily,
  fontSize,
  sizing,
} from "@/constants/theme";
import { usePalette } from "@/hooks/use-palette";

const faq = [
  [
    "Why is the directory empty?",
    "Services will appear once the city provides official details. The requests shown are examples.",
  ],
  [
    "Can I submit a request here?",
    "Online applications are not available yet. Contact City Hall for current procedures.",
  ],
  [
    "How do I change my details?",
    "Open Profile, choose Edit profile, then save your changes. Your sign-in username is read-only.",
  ],
  [
    "Are the hotline numbers real?",
    "No. They are fictional and cannot reach emergency services.",
  ],
] as const;

const notices = [
  [
    "Terms and conditions",
    "This demo does not issue IDs, accept payments, or submit applications. Use sample details only. Confirm service information with City Hall.",
  ],
  [
    "Privacy policy",
    "This demo stores your sign-in name, profile and preferences locally on this device. It does not save your password. Logging out deletes the saved session, including your edits and preferences.",
  ],
] as const;

const reveal = FadeIn.duration(140).reduceMotion(ReduceMotion.System);

export default function About() {
  const { dark } = usePalette();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [linkError, setLinkError] = useState(false);

  async function visitCity() {
    setLinkError(false);
    try {
      await Linking.openURL("https://trecemartirescity.gov.ph/");
    } catch {
      setLinkError(true);
    }
  }

  return (
    <SafeAreaView
      edges={["bottom", "left", "right"]}
      style={[styles.screen, dark && styles.darkSurface]}
    >
      <ScrollView contentContainerStyle={styles.page}>
        <View style={[styles.hero, dark && styles.darkHero]}>
          <Text style={[styles.title, dark && styles.darkAccent]}>
            <Text style={styles.initial}>e</Text>Trece
          </Text>
          <Text style={[styles.hint, dark && styles.darkMuted]}>
            Version {Constants.expoConfig?.version ?? "—"}
          </Text>
          <Text
            style={[styles.label, dark && styles.darkText, styles.centerText]}
          >
            City Government of Trece Martires
          </Text>
          <Text
            style={[styles.hint, dark && styles.darkMuted, styles.centerText]}
          >
            Explore city services and track sample requests in this
            demonstration app for Trece Martires, Cavite.
          </Text>
        </View>
        <Text
          accessibilityRole="header"
          style={[styles.heading, dark && styles.darkText]}
        >
          Frequently asked questions
        </Text>
        <View style={[styles.group, dark && styles.darkGroup]}>
          {faq.map(([question, answer], index) => {
            const open = expanded === question;
            return (
              <View
                key={question}
                style={
                  index > 0 && [styles.divider, dark && styles.darkDivider]
                }
              >
                <Pressable
                  accessibilityRole="button"
                  aria-expanded={open}
                  onPress={() => setExpanded(open ? null : question)}
                  style={({ pressed }) => [
                    styles.row,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.label,
                      dark && styles.darkText,
                      styles.question,
                    ]}
                  >
                    {question}
                  </Text>
                  <Text style={[styles.link, dark && styles.darkAccent]}>
                    {open ? "−" : "+"}
                  </Text>
                </Pressable>
                {open && (
                  <Animated.View entering={reveal} style={styles.answer}>
                    <Text style={[styles.hint, dark && styles.darkMuted]}>
                      {answer}
                    </Text>
                  </Animated.View>
                )}
              </View>
            );
          })}
        </View>
        <Text
          accessibilityRole="header"
          style={[styles.heading, dark && styles.darkText]}
        >
          For demo use only
        </Text>
        <View style={[styles.group, dark && styles.darkGroup]}>
          {notices.map(([title, body], index) => (
            <View
              key={title}
              style={[
                styles.field,
                index > 0 && [styles.divider, dark && styles.darkDivider],
              ]}
            >
              <Text
                accessibilityRole="header"
                style={[styles.label, dark && styles.darkText]}
              >
                {title}
              </Text>
              <Text style={[styles.hint, dark && styles.darkMuted]}>
                {body}
              </Text>
            </View>
          ))}
        </View>
        <Text
          accessibilityRole="header"
          style={[styles.heading, dark && styles.darkText]}
        >
          Contact us
        </Text>
        <View style={[styles.group, dark && styles.darkGroup]}>
          <View style={styles.field}>
            <Text style={[styles.label, dark && styles.darkText]}>
              For city services, contact City Hall.
            </Text>
            <Text selectable style={[styles.hint, dark && styles.darkMuted]}>
              City Hall, Governor’s Drive, Brgy. San Agustin, Trece Martires
              City, Cavite
            </Text>
            <Text selectable style={[styles.label, dark && styles.darkText]}>
              (046) 419-1313
            </Text>
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={visitCity}
            style={({ pressed }) => [
              styles.row,
              styles.divider,
              dark && styles.darkDivider,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.link, dark && styles.darkAccent]}>
              Visit city website ↗
            </Text>
          </Pressable>
          {linkError && (
            <Text role="alert" style={[styles.error, dark && styles.darkError]}>
              Could not open the website.
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: lightColors.surface },
  page: {
    width: "100%",
    maxWidth: sizing.pageWidth,
    alignSelf: "center",
    padding: sizing.pageInset,
    paddingBottom: 52,
    gap: sizing.sectionGap,
  },
  initial: { color: "#DA9200" },
  centerText: { textAlign: "center" },
  question: { flex: 1 },
  answer: { paddingBottom: 16 },
  title: {
    fontFamily,
    fontSize: 34,
    color: lightColors.accent,
    fontWeight: "700",
    letterSpacing: -0.7,
  },
  group: {
    borderRadius: sizing.cardRadius,
    borderWidth: 1,
    borderColor: lightColors.divider,
    paddingHorizontal: 16,
  },
  hero: {
    borderRadius: 20,
    padding: 18,
    gap: 8,
    backgroundColor: lightColors.canvas,
    alignItems: "center",
  },
  heading: {
    fontFamily,
    color: lightColors.text,
    fontWeight: "600",
    fontSize: fontSize.heading,
  },
  label: {
    fontFamily,
    color: lightColors.text,
    fontSize: fontSize.body,
    fontWeight: "500",
  },
  hint: {
    fontFamily,
    color: lightColors.muted,
    fontSize: fontSize.caption,
    lineHeight: 20,
  },
  link: {
    fontFamily,
    color: lightColors.accent,
    fontWeight: "600",
    fontSize: fontSize.body,
  },
  field: { gap: 6, paddingVertical: 12 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 54,
    paddingVertical: 8,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: lightColors.divider,
  },
  error: { color: lightColors.error, fontFamily, fontSize: 15 },
  pressed: { opacity: 0.6 },

  darkSurface: { backgroundColor: darkColors.surface },
  darkAccent: { color: darkColors.accent },
  darkGroup: { borderColor: darkColors.divider },
  darkHero: { backgroundColor: darkColors.canvas },
  darkText: { color: darkColors.text },
  darkMuted: { color: darkColors.muted },
  darkDivider: { borderTopColor: darkColors.divider },
  darkError: { color: darkColors.error },
});
