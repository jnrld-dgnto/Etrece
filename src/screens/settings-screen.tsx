import { useLanguage } from "@/hooks/use-language";
import { Host, Switch } from "@expo/ui";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { appearances, languages, type Settings } from "@/constants/resident";
import { useSession } from "@/context/session-context";
import { usePalette } from "@/hooks/use-palette";
import { useProfileStyles } from "./profile-styles";

const notifications = [
  ["requests", "Request updates"],
  ["announcements", "City announcements"],
  ["emergencies", "Emergency alerts"],
] as const;

export default function Preferences() {
  const { t } = useLanguage();
  const styles = useProfileStyles();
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
      setError(t("Could not save preferences. Check device storage and try again."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      {!!error && <Text role="alert" style={[styles.error, { padding: 16 }]}>{error}</Text>}
      <ScrollView contentContainerStyle={styles.page}>
        <Text accessibilityRole="header" style={styles.heading}>{t("Notifications")}</Text>
        <View style={styles.group}>
          {notifications.map(([key, label], index) => (
            <View key={key} style={[{ paddingVertical: 4 }, index > 0 && styles.divider]}>
              <Host matchContents={{ vertical: true }} colorScheme={dark ? "dark" : "light"}>
                <Switch label={t(label)} value={settings[key]} disabled={saving}
                  onValueChange={(enabled) => update({ [key]: enabled })} />
              </Host>
            </View>
          ))}
        </View>
        <Text style={styles.hint}>{t("Demo only. No notifications will be sent.")}</Text>
        {([
          ["appearance", t("Appearance"), appearances],
          ["language", t("Language"), languages],
        ] as const).map(([key, title, options]) => (
          <View key={key} style={{ gap: 12 }}>
            <Text accessibilityRole="header" style={styles.heading}>{title}</Text>
            <View style={styles.group}>
              {options.map((option, index) => (
                <Pressable key={option} accessibilityRole="radio" disabled={saving}
                  accessibilityState={{ checked: settings[key] === option }}
                  onPress={() => update({ [key]: option })}
                  style={({ pressed }) => [styles.row, index > 0 && styles.divider, pressed && styles.pressed]}>
                  <Text style={styles.label}>{t(option)}</Text>
                  {settings[key] === option && <Text style={styles.link}>✓</Text>}
                </Pressable>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
