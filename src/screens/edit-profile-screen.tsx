import { Button, Host } from "@expo/ui";
import { router, useNavigation } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ResidentAvatar } from "@/components/resident-avatar";
import { fontFamily, fontSize, sizing } from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { themed, usePalette } from "@/hooks/use-palette";

// These IDs are persisted independently of the order in the picker.
const avatarIds = [0, 12, 7, 8, 9, 10, 11] as const;

const fields = [
  ["email", "Email", "email-address", 100],
  ["mobile", "Mobile number", "phone-pad", 20],
  ["barangay", "Barangay", "default", 50],
  ["address", "Complete address", "default", 150],
] as const;

export default function EditProfile() {
  const navigation = useNavigation();
  const { session, profile, saveProfile } = useSession();
  const [draft, setDraft] = useState(profile);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const styles = useStyles();
  const { dark, accent } = usePalette();

  async function save() {
    if (busy) return;
    const next = { ...draft };
    for (const [key] of fields) {
      next[key] = draft[key].trim();
    }
    next.barangay = next.barangay.replace(/^(brgy\.?|barangay)(?:\s+|$)/i, "");
    if (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email))
      return setError("Enter a valid email address.");
    if (
      next.mobile &&
      !/^(09|\+639)\d{9}$/.test(next.mobile.replace(/[\s-]/g, ""))
    ) {
      return setError(
        "Use a Philippine mobile number beginning with 09 or +639.",
      );
    }
    setBusy(true);
    setError("");
    try {
      await saveProfile(next);
      if (!navigation.isFocused()) return;
      if (router.canGoBack()) router.back();
      else router.replace("/profile");
    } catch {
      setBusy(false);
      setError("Could not save changes. Check device storage and try again.");
    }
  }

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.page}
      >
        <Text style={styles.hint}>
          All fields are optional. Use sample details only. Edits stay on this
          device until logout.
        </Text>
        <Text style={styles.heading}>Choose an avatar</Text>
        <View style={styles.choices}>
          {avatarIds.map((id, index) => (
            <Pressable
              key={id}
              accessibilityRole="radio"
              accessibilityLabel={`Avatar ${index + 1}`}
              aria-checked={draft.avatar === id}
              disabled={busy}
              onPress={() => setDraft({ ...draft, avatar: id })}
              style={[styles.choice, draft.avatar === id && styles.selected]}
            >
              <ResidentAvatar id={id} size={36} />
            </Pressable>
          ))}
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Username (read-only)</Text>
          <Text selectable style={styles.hint}>
            {session}
          </Text>
        </View>
        {fields.map(([key, label, keyboard, limit]) => (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
              accessibilityLabel={label}
              value={draft[key]}
              editable={!busy}
              onChangeText={(value) => setDraft({ ...draft, [key]: value })}
              style={styles.input}
              keyboardType={keyboard}
              maxLength={limit}
              autoCapitalize={key === "email" ? "none" : "words"}
              autoCorrect={false}
              multiline={key === "address"}
            />
          </View>
        ))}
        {!!error && (
          <Text role="alert" style={styles.error}>
            {error}
          </Text>
        )}
        <Host
          matchContents={{ vertical: true }}
          colorScheme={dark ? "dark" : "light"}
          seedColor={accent}
          ignoreSafeArea="all"
        >
          <Button
            label={busy ? "Saving…" : "Save changes"}
            disabled={busy}
            onPress={save}
            style={styles.save}
          />
        </Host>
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
    field: { gap: 8 },
    error: { color: colors.error, fontFamily, fontSize: 15 },
    choices: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
    choice: {
      minWidth: 48,
      minHeight: 48,
      padding: 4,
      borderWidth: 2,
      borderColor: colors.divider,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
    },
    selected: { backgroundColor: colors.canvas, borderColor: colors.accent },
    input: {
      fontFamily,
      fontSize: fontSize.body,
      color: colors.text,
      backgroundColor: colors.field,
      padding: 14,
      borderWidth: 1,
      borderColor: colors.divider,
      borderRadius: 12,
    },
    save: { width: "100%" as const, height: sizing.controlHeight },
  }),
);
