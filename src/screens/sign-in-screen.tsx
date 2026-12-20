import { Button, Host } from "@expo/ui";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { type ComponentRef, useRef, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, fontFamily, sizing } from "@/constants/theme";
import { useSession } from "@/context/session-context";

function comingSoon() {
  Alert.alert("Coming soon");
}

export default function SignIn() {
  const { signIn, clearSignOut, signedOut } = useSession();
  const passwordInput = useRef<ComponentRef<typeof TextInput>>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const missingName = submitted && !username.trim();
  const missingPassword = submitted && !password.trim();

  async function submit() {
    if (busy) return;
    setError("");
    setSubmitted(true);
    if (!username.trim() || !password.trim()) return;

    setBusy(true);
    try {
      await signIn(username);
    } catch {
      setError(
        "Couldn’t save your session. Check device storage and try again.",
      );
      setBusy(false);
    }
  }

  function fieldStyle(name: string, invalid: boolean) {
    return [
      styles.field,
      focused === name && styles.focused,
      invalid && styles.invalid,
    ];
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          disabled={busy}
          onPress={() => {
            if (signedOut) clearSignOut();
            else router.dismissTo("/");
          }}
          style={({ pressed }) => [styles.back, pressed && styles.backPressed]}
        >
          <SymbolView
            name={{
              ios: "chevron.left",
              android: "chevron_left",
              web: "chevron_left",
            }}
            size={24}
            tintColor={colors.text}
          />
        </Pressable>
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={styles.title}>
            Sign in
          </Text>
          <Text style={styles.subtitle}>
            Sign in to access your Etrece account.
          </Text>
        </View>
        <View style={styles.group}>
          <Text style={styles.label}>Username</Text>
          <View style={fieldStyle("username", missingName)}>
            <TextInput
              testID="username"
              accessibilityLabel="Username"
              value={username}
              onChangeText={setUsername}
              editable={!busy}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardAppearance="light"
              placeholder="Enter your username"
              placeholderTextColor={colors.muted}
              style={styles.input}
              onFocus={() => setFocused("username")}
              onBlur={() => setFocused("")}
              returnKeyType="next"
              onSubmitEditing={() => passwordInput.current?.focus()}
            />
          </View>
          {missingName && (
            <Text role="alert" style={styles.error}>
              Enter a username.
            </Text>
          )}
        </View>
        <View style={styles.group}>
          <Text style={styles.label}>Password</Text>
          <View style={fieldStyle("password", missingPassword)}>
            <TextInput
              ref={passwordInput}
              testID="password"
              accessibilityLabel="Password"
              value={password}
              onChangeText={setPassword}
              editable={!busy}
              secureTextEntry={!visible}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              keyboardAppearance="light"
              placeholder="Enter your password"
              placeholderTextColor={colors.muted}
              style={styles.input}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused("")}
              returnKeyType="done"
              onSubmitEditing={submit}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={visible ? "Hide password" : "Show password"}
              onPress={() => setVisible(!visible)}
              style={styles.toggle}
            >
              <SymbolView
                name={
                  visible
                    ? {
                        ios: "eye.slash",
                        android: "visibility_off",
                        web: "visibility_off",
                      }
                    : { ios: "eye", android: "visibility", web: "visibility" }
                }
                size={22}
                tintColor={colors.muted}
              />
            </Pressable>
          </View>
          {missingPassword && (
            <Text role="alert" style={styles.error}>
              Enter a password.
            </Text>
          )}
        </View>
        <Pressable
          accessibilityRole="link"
          onPress={comingSoon}
          style={styles.forgot}
        >
          <Text style={styles.link}>Forgot Password</Text>
        </Pressable>
        {error ? (
          <Text role="alert" style={styles.error}>
            {error}
          </Text>
        ) : null}
        <Host
          matchContents={{ vertical: true }}
          ignoreSafeArea="all"
          colorScheme="light"
          seedColor={colors.accent}
          aria-busy={busy}
        >
          <Button
            testID="Sign In"
            label={busy ? "Signing in…" : "Sign In"}
            disabled={busy}
            onPress={submit}
            style={styles.action}
          />
        </Host>
        <View style={styles.signup}>
          <Text style={styles.prompt}>Don’t have an account?</Text>
          <Pressable
            accessibilityRole="link"
            onPress={comingSoon}
            style={styles.create}
          >
            <Text style={styles.link}>Create Account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F0F0F1" },
  content: {
    width: "100%",
    maxWidth: sizing.formWidth,
    alignSelf: "center",
    paddingHorizontal: 22,
    paddingVertical: 16,
    gap: 20,
  },
  back: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  backPressed: { opacity: 0.65 },
  intro: { gap: 10, marginVertical: 10 },
  title: {
    fontFamily,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.6,
    color: colors.text,
  },
  subtitle: { fontFamily, fontSize: 14, lineHeight: 21, color: colors.muted },
  group: { gap: 10 },
  label: { fontFamily, fontWeight: "500", fontSize: 14, color: colors.text },
  error: { fontFamily, fontSize: 14, color: colors.error },
  field: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "transparent",
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
  focused: { borderColor: colors.accent },
  invalid: { borderColor: colors.error },
  input: {
    flex: 1,
    color: colors.text,
    fontFamily,
    fontSize: 16,
    minHeight: 54,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  toggle: {
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
  },
  forgot: {
    alignSelf: "flex-end",
    minHeight: 48,
    justifyContent: "center",
    marginTop: -16,
  },
  action: {
    width: "100%" as const,
    height: sizing.controlHeight,
    borderRadius: sizing.controlRadius,
  },
  link: { color: colors.accent, fontFamily, fontSize: 14, fontWeight: "600" },
  signup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    columnGap: 6,
  },
  prompt: { fontFamily, fontSize: 14, color: colors.muted },
  create: { minHeight: 48, justifyContent: "center" },
});
