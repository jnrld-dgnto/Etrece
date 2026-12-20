import { Host, Switch } from "@expo/ui";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { fontFamily, fontSize, sizing } from "@/constants/theme";
import { type Settings, useSession } from "@/context/session-context";
import { themed, usePalette } from "@/hooks/use-palette";

const notifications = [
  ["requests", "Request updates"],
  ["announcements", "City announcements"],
  ["emergencies", "Emergency alerts"],
] as const;

export default function Preferences() {
  const styles = useStyles();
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
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      {!!error && (
        <Text role="alert" style={styles.error}>
          {error}
        </Text>
      )}
      <ScrollView contentContainerStyle={styles.page}>
        <Text accessibilityRole="header" style={styles.heading}>
          Notifications
        </Text>
        <View style={styles.group}>
          {notifications.map(([key, label], index) => (
            <View
              key={key}
              style={[styles.notification, index > 0 && styles.divider]}
            >
              <Host
                matchContents={{ vertical: true }}
                colorScheme={dark ? "dark" : "light"}
              >
                <Switch
                  label={label}
                  value={settings[key]}
                  disabled={saving}
                  onValueChange={(enabled) => update({ [key]: enabled })}
                />
              </Host>
            </View>
          ))}
        </View>
        <Text style={styles.hint}>
          Demo only. No notifications will be sent.
        </Text>
        <Text accessibilityRole="header" style={styles.heading}>
          Appearance
        </Text>
        <View style={styles.group}>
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
                  index > 0 && styles.divider,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.label}>{appearance}</Text>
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

const useStyles = themed((colors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.surface },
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
      borderColor: colors.divider,
      paddingHorizontal: 16,
    },
    heading: {
      fontFamily,
      color: colors.text,
      fontWeight: "600",
      fontSize: fontSize.heading,
    },
    label: {
      fontFamily,
      color: colors.text,
      fontSize: fontSize.body,
      fontWeight: "500",
    },
    hint: {
      fontFamily,
      color: colors.muted,
      fontSize: fontSize.caption,
      lineHeight: 20,
    },
    link: {
      fontFamily,
      color: colors.accent,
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
      borderTopColor: colors.divider,
    },
    notification: { paddingVertical: 4 },
    error: { padding: 16, color: colors.error, fontFamily, fontSize: 15 },
    pressed: { opacity: 0.6 },
  }),
);
