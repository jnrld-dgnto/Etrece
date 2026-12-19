import { useLanguage } from "@/hooks/use-language";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ResidentAvatar } from "@/components/resident-avatar";
import { useSession } from "@/context/session-context";
import { useProfileStyles } from "./profile-styles";

export default function Profile() {
  const { t } = useLanguage();
  const { profile, signOut } = useSession();
  const [busy, setBusy] = useState(false);
  const styles = useProfileStyles();

  const [error, setError] = useState("");

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await signOut();
    } catch {
      setBusy(false);
      setError(t("Could not log out. Check device storage and try again."));
    }
  }

  function confirmLogout() {
    const message = t("Your demo profile and settings will reset on this device.");
    if (Platform.OS === "web") {
      if (window.confirm(t("Log out?") + " " + message)) void logout();
      return;
    }
    Alert.alert(t("Log out?"), message, [
      { text: t("Cancel"), style: "cancel" },
      { text: t("Log out"), style: "destructive", onPress: logout },
    ]);
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.page}>
        <Text accessibilityRole="header" style={styles.title}>{t("Profile")}</Text>
        <View style={styles.hero}>
          <ResidentAvatar id={profile.avatar} size={60} />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.hint}>Brgy. {profile.barangay}, Trece Martires City</Text>
          <Pressable accessibilityRole="button" onPress={() => router.push("/edit-profile")}
            style={({ pressed }) => [styles.center, pressed && styles.pressed]}>
            <Text style={styles.link}>{t("Edit profile")}</Text>
          </Pressable>
        </View>
        <View style={styles.group}>
          {[
            [t("Email"), profile.email], [t("Mobile number"), profile.mobile], [t("Complete address"), profile.address],
          ].map(([label, value], index) => (
            <View key={label} style={[styles.field, index > 0 && styles.divider]}>
              <Text style={styles.hint}>{label}</Text>
              <Text selectable style={styles.label}>{value}</Text>
            </View>
          ))}
        </View>
        <View style={styles.group}>
          {([[t("Settings"), "/settings"], [t("About"), "/about"]] as const).map(([label, href], index) => (
            <Pressable key={href} accessibilityRole="link" onPress={() => router.push(href)}
              style={({ pressed }) => [styles.row, index > 0 && styles.divider, pressed && styles.pressed]}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.link}>›</Text>
            </Pressable>
          ))}
        </View>
        {!!error && <Text role="alert" style={styles.error}>{error}</Text>}
        <Pressable testID="Logout" accessibilityRole="button" disabled={busy} onPress={confirmLogout}
          style={({ pressed }) => [styles.center, pressed && styles.pressed]}>
          <Text style={[styles.error, { fontWeight: "600" }]}>{busy ? t("Logging out…") : t("Log out")}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
