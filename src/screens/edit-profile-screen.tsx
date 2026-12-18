import { router, useNavigation } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
      if (!next[key]) return setError(label + " is required.");
    }
    next.barangay = next.barangay.replace(/^(brgy\.?|barangay)\s+/i, "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) return setError("Enter a valid email address.");
    if (!/^(09|\+639)\d{9}$/.test(next.mobile.replace(/[\s-]/g, ""))) {
      return setError("Use a Philippine mobile number beginning with 09 or +639.");
    }
    setBusy(true);
    setError("");
    try {
      await saveProfile(next);
      if (navigation.isFocused()) router.dismissTo("/profile");
    } catch {
      setBusy(false);
      setError("Could not save changes. Check device storage and try again.");
    }
  }

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
        <Text style={styles.hint}>Use sample details only. Edits stay on this device until logout.</Text>
        <Text style={styles.heading}>Choose an avatar</Text>
        <View style={styles.choices}>
          {avatars.map((avatar, index) => (
            <Pressable key={avatar} accessibilityRole="radio" accessibilityLabel={"Avatar " + (index + 1)}
              accessibilityState={{ checked: draft.avatar === index }} disabled={busy}
              onPress={() => setDraft({ ...draft, avatar: index })}
              style={[styles.choice, draft.avatar === index && styles.selected]}>
              <Text style={{ fontSize: 30 }}>{avatar}</Text>
            </Pressable>
          ))}
        </View>
        {fields.map(([key, label, keyboard, limit]) => (
          <View key={key} style={{ gap: 8 }}>
            <Text style={styles.label}>{label}</Text>
            <TextInput accessibilityLabel={label} value={draft[key]} editable={!busy}
              onChangeText={(value) => setDraft({ ...draft, [key]: value })}
              style={styles.input} keyboardType={keyboard} maxLength={limit}
              autoCapitalize={key === "email" ? "none" : "words"} autoCorrect={false}
              multiline={key === "address"} />
          </View>
        ))}
        {!!error && <Text role="alert" style={styles.error}>{error}</Text>}
        <Pressable accessibilityRole="button" disabled={busy} onPress={save}
          style={({ pressed }) => [buttonStyles.button, (pressed || busy) && styles.pressed]}>
          <Text style={buttonStyles.label}>{busy ? "Saving…" : "Save changes"}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
