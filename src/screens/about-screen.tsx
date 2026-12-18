import Constants from "expo-constants";
import * as Linking from "expo-linking";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeIn, ReduceMotion } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLanguage } from "@/hooks/use-language";
import { usePalette } from "@/hooks/use-palette";
import { useProfileStyles } from "./profile-styles";

const faq = [
  ["Why is the directory empty?", "Services will appear once the city provides official details. The requests shown are examples."],
  ["Can I submit a request here?", "Online applications are not available yet. Contact City Hall for current procedures."],
  ["How do I change my details?", "Open Profile, choose Edit profile, then save your changes. Your greeting and barangay will update on Home."],
  ["Are the hotline numbers real?", "No. They are fictional and cannot reach emergency services."],
] as const;

const notices = [
  ["Terms and conditions", "This demo does not issue IDs, accept payments, or submit applications. Use sample details only. Confirm service information with City Hall."],
  ["Privacy policy", "This demo stores your sign-in name, profile and preferences locally on this device. It does not save your password. Logging out deletes the saved session, including your edits and preferences."],
] as const;

const reveal = FadeIn.duration(140).reduceMotion(ReduceMotion.System);

export default function About() {
  const { t } = useLanguage();
  const colors = usePalette();
  const styles = useProfileStyles();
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
    <SafeAreaView edges={["bottom", "left", "right"]} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.accent, fontSize: 34 }]}>
            <Text style={{ color: "#DA9200" }}>e</Text>Trece
          </Text>
          <Text style={styles.hint}>{t("Version")} {Constants.expoConfig?.version ?? "—"}</Text>
          <Text style={[styles.label, { textAlign: "center" }]}>{t("City Government of Trece Martires")}</Text>
          <Text style={[styles.hint, { textAlign: "center" }]}>
            {t("Explore city services and track sample requests in this demonstration app for Trece Martires, Cavite.")}
          </Text>
        </View>
        <Text accessibilityRole="header" style={styles.heading}>{t("Frequently asked questions")}</Text>
        <View style={styles.group}>
          {faq.map(([question, answer], index) => {
            const open = expanded === question;
            return (
              <View key={question} style={index > 0 && styles.divider}>
                <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }}
                  onPress={() => setExpanded(open ? null : question)}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
                  <Text style={[styles.label, { flex: 1 }]}>{t(question)}</Text>
                  <Text style={styles.link}>{open ? "−" : "+"}</Text>
                </Pressable>
                {open && (
                  <Animated.View entering={reveal} style={{ paddingBottom: 16 }}>
                    <Text style={styles.hint}>{t(answer)}</Text>
                  </Animated.View>
                )}
              </View>
            );
          })}
        </View>
        <Text accessibilityRole="header" style={styles.heading}>{t("For demo use only")}</Text>
        <View style={styles.group}>
          {notices.map(([title, body], index) => (
            <View key={title} style={[styles.field, index > 0 && styles.divider]}>
              <Text accessibilityRole="header" style={styles.label}>{t(title)}</Text>
              <Text style={styles.hint}>{t(body)}</Text>
            </View>
          ))}
        </View>
        <Text accessibilityRole="header" style={styles.heading}>{t("Contact us")}</Text>
        <View style={styles.group}>
          <View style={styles.field}>
            <Text style={styles.label}>{t("For city services, contact City Hall.")}</Text>
            <Text selectable style={styles.hint}>{t("City Hall")}, Governor’s Drive, Brgy. San Agustin, Trece Martires City, Cavite</Text>
            <Text selectable style={styles.label}>(046) 419-1313</Text>
          </View>
          <Pressable accessibilityRole="link" onPress={visitCity}
            style={({ pressed }) => [styles.row, styles.divider, pressed && styles.pressed]}>
            <Text style={styles.link}>{t("Visit city website")} ↗</Text>
          </Pressable>
          {linkError && <Text role="alert" style={styles.error}>{t("Could not open the website.")}</Text>}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
