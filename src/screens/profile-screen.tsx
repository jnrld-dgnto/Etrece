import { Link } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { buttonStyles, colors, fontFamily } from "@/constants/theme";
import { useSession } from "@/context/session-context";

export default function Profile() {
  const { session, signOut } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await signOut();
    } catch {
      setError("Couldn’t clear your saved session. Please try again.");
      setBusy(false);
    }
  }

  const theme =
    useColorScheme() === "dark"
      ? {
          canvas: "#0B1220",
          surface: "#151F32",
          text: "#F4F8FF",
          error: "#FFA6AA",
        }
      : colors;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.canvas }}>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text
            accessibilityRole="header"
            style={[styles.title, { color: theme.text }]}
          >
            Welcome, {session}
          </Text>
          <Link href="/(tabs)/settings" style={[styles.link, { color: theme.text }]}>Settings</Link>
          <Link href="/(tabs)/about" style={[styles.link, { color: theme.text }]}>About</Link>
          {error ? (
            <Text role="alert" style={[styles.error, { color: theme.error }]}>
              {error}
            </Text>
          ) : null}
          <Pressable
            testID="Logout"
            accessibilityRole="button"
            disabled={busy}
            accessibilityState={{ busy, disabled: busy }}
            onPress={logout}
            style={({ pressed }) => [
              buttonStyles.button,
              pressed && buttonStyles.pressed,
              busy && buttonStyles.disabled,
            ]}
          >
            <Text style={buttonStyles.label}>
              {busy ? "Logging out…" : "Logout"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  card: {
    width: "100%",
    maxWidth: 432,
    padding: 26,
    borderRadius: 26,
    gap: 22,
    boxShadow: "0 14px 42px rgba(23, 58, 117, 0.10)",
  },
  link: { fontFamily, fontSize: 16, paddingVertical: 12 },
  title: { fontFamily, fontSize: 24, fontWeight: "700", letterSpacing: -1 },
  error: { fontFamily, fontSize: 14 },
});
