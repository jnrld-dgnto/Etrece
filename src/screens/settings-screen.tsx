import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { NotificationSwitch } from "@/components/notification-switch";
import {
  darkColors,
  lightColors,
  fontFamily,
  fontSize,
  sizing,
} from "@/constants/theme";
import { type Settings, useSession } from "@/context/session-context";
import { usePalette } from "@/hooks/use-palette";

const notifications = [
  ["requests", "Request updates"],
  ["announcements", "City announcements"],
  ["emergencies", "Emergency alerts"],
] as const;

export default function Preferences() {
  const { dark } = usePalette();
  const { settings, saveSettings } = useSession();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function update(changes: Partial<Settings>) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await saveSettings(changes);
    } catch {
      setError(
        "Could not save preferences. Check device storage and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={[styles.screen, dark && styles.darkSurface]}
    >
      {!!error && (
        <Text role="alert" style={[styles.error, dark && styles.darkError]}>
          {error}
        </Text>
      )}
      <ScrollView contentContainerStyle={styles.page}>
        <Text
          accessibilityRole="header"
          style={[styles.heading, dark && styles.darkText]}
        >
          Notifications
        </Text>
        <View style={[styles.group, dark && styles.darkGroup]}>
          {notifications.map(([key, label], index) => (
            <View
              key={key}
              style={[
                styles.notification,
                index > 0 && [styles.divider, dark && styles.darkDivider],
              ]}
            >
              <Pressable
                accessible={false}
                disabled={saving}
                style={styles.notificationLabel}
                onPress={() => update({ [key]: !settings[key] })}
              >
                <Text style={[styles.switchText, dark && styles.darkText]}>
                  {label}
                </Text>
              </Pressable>
              <NotificationSwitch
                label={label}
                value={settings[key]}
                disabled={saving}
                onValueChange={(enabled) => update({ [key]: enabled })}
              />
            </View>
          ))}
        </View>
        <Text style={[styles.hint, dark && styles.darkMuted]}>
          Demo only. No notifications will be sent.
        </Text>
        <Text
          accessibilityRole="header"
          style={[styles.heading, dark && styles.darkText]}
        >
          Appearance
        </Text>
        <View style={[styles.group, dark && styles.darkGroup]}>
          {(["System default", "Light", "Dark"] as const).map(
            (appearance, index) => (
              <Pressable
                key={appearance}
                accessibilityRole="radio"
                disabled={saving}
                aria-checked={settings.appearance === appearance}
                onPress={() => update({ appearance })}
                style={({ pressed }) => [
                  styles.row,
                  index > 0 && [styles.divider, dark && styles.darkDivider],
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.label, dark && styles.darkText]}>
                  {appearance}
                </Text>
                {settings.appearance === appearance && (
                  <Text style={styles.link}>✓</Text>
                )}
              </Pressable>
            ),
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
  group: {
    borderRadius: sizing.cardRadius,
    borderWidth: 1,
    borderColor: lightColors.divider,
    paddingHorizontal: 16,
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
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 54,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: lightColors.divider,
  },
  notification: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    gap: 8,
  },
  notificationLabel: { flex: 1, minHeight: 48, justifyContent: "center" },
  switchText: { fontFamily, fontSize: fontSize.body, color: lightColors.text },
  error: { padding: 16, color: lightColors.error, fontFamily, fontSize: 15 },
  pressed: { opacity: 0.6 },

  darkSurface: { backgroundColor: darkColors.surface },
  darkGroup: { borderColor: darkColors.divider },
  darkText: { color: darkColors.text },
  darkMuted: { color: darkColors.muted },
  darkDivider: { borderTopColor: darkColors.divider },
  darkError: { color: darkColors.error },
});
