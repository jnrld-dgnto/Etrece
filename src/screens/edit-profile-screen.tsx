import { useLanguage } from "@/hooks/use-language";
import { router, useNavigation } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ResidentAvatar } from "@/components/resident-avatar";
import { avatars } from "@/constants/resident";
import { buttonStyles } from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { useProfileStyles } from "./profile-styles";

const fields = [
  ["name", "Full name", "default", 64],
  ["email", "Email", "email-address", 100],
  ["mobile", "Mobile number", "phone-pad", 20],
  ["barangay", "Barangay", "default", 50],
  ["address", "Complete address", "default", 150],
] as const;

export default function EditProfile() {
  const { t } = useLanguage();
  const navigation = useNavigation();
  const { profile, saveProfile } = useSession();
  const [draft, setDraft] = useState(profile);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const styles = useProfileStyles();

  async function save() {
    if (busy) return;
    const next = { ...draft };
    for (const [key, label] of fields) {
      next[key] = draft[key].trim();
      if (!next[key]) return setError(t("{field} is required.").replace("{field}", t(label)));
    }
    next.barangay = next.barangay.replace(/^(brgy\.?|barangay)\s+/i, "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) return setError(t("Enter a valid email address."));
    if (!/^(09|\+639)\d{9}$/.test(next.mobile.replace(/[\s-]/g, ""))) {
      return setError(t("Use a Philippine mobile number beginning with 09 or +639."));
    }
    setBusy(true);
    setError("");
    try {
      await saveProfile(next);
      if (navigation.isFocused()) router.dismissTo("/profile");
    } catch {
      setBusy(false);
      setError(t("Could not save changes. Check device storage and try again."));
    }
  }

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
        <Text style={styles.hint}>{t("Use sample details only. Edits stay on this device until logout.")}</Text>
        <Text style={styles.heading}>{t("Choose an avatar")}</Text>
        <View style={styles.choices}>
          {avatars.map(({ id }, index) => (
            <Pressable key={id} accessibilityRole="radio"
              accessibilityLabel={t("Avatar {number}").replace("{number}", String(index + 1))}
              accessibilityState={{ checked: draft.avatar === id }} disabled={busy}
              onPress={() => setDraft({ ...draft, avatar: id })}
              style={[styles.choice, draft.avatar === id && styles.selected]}>
              <ResidentAvatar id={id} size={36} />
            </Pressable>
          ))}
        </View>
        {fields.map(([key, label, keyboard, limit]) => (
          <View key={key} style={{ gap: 8 }}>
            <Text style={styles.label}>{t(label)}</Text>
            <TextInput accessibilityLabel={t(label)} value={draft[key]} editable={!busy}
              onChangeText={(value) => setDraft({ ...draft, [key]: value })}
              style={styles.input} keyboardType={keyboard} maxLength={limit}
              autoCapitalize={key === "email" ? "none" : "words"} autoCorrect={false}
              multiline={key === "address"} />
          </View>
        ))}
        {!!error && <Text role="alert" style={styles.error}>{error}</Text>}
        <Pressable accessibilityRole="button" disabled={busy} onPress={save}
          style={({ pressed }) => [buttonStyles.button, (pressed || busy) && styles.pressed]}>
          <Text style={buttonStyles.label}>{busy ? t("Saving…") : t("Save changes")}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
