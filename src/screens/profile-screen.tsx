import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ResidentAvatar } from "@/components/resident-avatar";
import {
  darkColors,
  lightColors,
  fontFamily,
  fontSize,
  sizing,
} from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { usePalette } from "@/hooks/use-palette";

export default function Profile() {
  const { session, profile, signOut } = useSession();
  const [busy, setBusy] = useState(false);
  const { dark } = usePalette();
  const [error, setError] = useState("");

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await signOut();
    } catch {
      setBusy(false);
      setError("Could not log out. Check device storage and try again.");
    }
  }

  function confirmLogout() {
    const message = "Your demo profile and settings will reset on this device.";
    if (Platform.OS === "web") {
      if (window.confirm("Log out? " + message)) void logout();
      return;
    }
    Alert.alert("Log out?", message, [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: logout },
    ]);
  }

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.screen, dark && styles.darkSurface]}
    >
      <ScrollView contentContainerStyle={styles.page}>
        <Text
          accessibilityRole="header"
          style={[styles.title, dark && styles.darkText]}
        >
          Profile
        </Text>
        <View style={[styles.hero, dark && styles.darkHero]}>
          <ResidentAvatar id={profile.avatar} size={60} />
          <Text style={[styles.name, dark && styles.darkText]}>{session}</Text>
          {!!profile.barangay && (
            <Text style={[styles.hint, dark && styles.darkMuted]}>
              Brgy. {profile.barangay}, Trece Martires City
            </Text>
          )}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/edit-profile")}
            style={({ pressed }) => [styles.center, pressed && styles.pressed]}
          >
            <Text style={[styles.link, dark && styles.darkAccent]}>
              Edit profile
            </Text>
          </Pressable>
        </View>
        <View style={[styles.group, dark && styles.darkGroup]}>
          {[
            ["Email", profile.email],
            ["Mobile number", profile.mobile],
            ["Complete address", profile.address],
          ].map(([label, value], index) => (
            <View
              key={label}
              style={[
                styles.field,
                index > 0 && [styles.divider, dark && styles.darkDivider],
              ]}
            >
              <Text style={[styles.hint, dark && styles.darkMuted]}>
                {label}
              </Text>
              <Text selectable style={[styles.label, dark && styles.darkText]}>
                {value || "—"}
              </Text>
            </View>
          ))}
        </View>
        <View style={[styles.group, dark && styles.darkGroup]}>
          {(
            [
              ["Settings", "/settings"],
              ["About", "/about"],
            ] as const
          ).map(([label, href], index) => (
            <Pressable
              key={href}
              accessibilityRole="link"
              onPress={() => router.push(href)}
              style={({ pressed }) => [
                styles.row,
                index > 0 && [styles.divider, dark && styles.darkDivider],
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.label, dark && styles.darkText]}>
                {label}
              </Text>
              <Text style={[styles.link, dark && styles.darkAccent]}>›</Text>
            </Pressable>
          ))}
        </View>
        {!!error && (
          <Text role="alert" style={[styles.error, dark && styles.darkError]}>
            {error}
          </Text>
        )}
        <Pressable
          testID="Logout"
          accessibilityRole="button"
          disabled={busy}
          onPress={confirmLogout}
          style={({ pressed }) => [styles.center, pressed && styles.pressed]}
        >
          <Text style={[styles.error, dark && styles.darkError, styles.logout]}>
            {busy ? "Logging out…" : "Log out"}
          </Text>
        </Pressable>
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
  title: {
    fontFamily,
    fontSize: 28,
    color: lightColors.text,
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
  name: {
    fontFamily,
    color: lightColors.text,
    fontWeight: "700",
    fontSize: 21,
    textAlign: "center",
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
    justifyContent: "space-between",
    gap: 10,
    minHeight: 54,
    paddingVertical: 8,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: lightColors.divider,
  },
  center: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  logout: { fontWeight: "600" },
  error: { color: lightColors.error, fontFamily, fontSize: 15 },
  pressed: { opacity: 0.6 },

  darkSurface: { backgroundColor: darkColors.surface },
  darkText: { color: darkColors.text },
  darkGroup: { borderColor: darkColors.divider },
  darkHero: { backgroundColor: darkColors.canvas },
  darkMuted: { color: darkColors.muted },
  darkAccent: { color: darkColors.accent },
  darkDivider: { borderTopColor: darkColors.divider },
  darkError: { color: darkColors.error },
});
