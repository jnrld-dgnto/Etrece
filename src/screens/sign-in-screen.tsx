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

import { Brand } from "@/components/brand";
import { buttonStyles, colors } from "@/constants/theme";
import { useSession } from "@/context/session-context";

function comingSoon() {
  Alert.alert("Coming soon");
}

export default function SignIn() {
  const { signIn } = useSession();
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
    const borderColor = focused === name ? colors.accent : colors.border;
    return [
      styles.field,
      { borderColor: invalid ? colors.error : borderColor },
    ];
  }

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <Brand />
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={styles.title}>
            Welcome back
          </Text>
          <Text style={styles.subtitle}>Sign in to continue.</Text>
        </View>
        <View style={styles.group}>
          <Text style={[styles.label, { color: colors.text }]}>Username</Text>
          <View style={fieldStyle("username", missingName)}>
            <SymbolView
              name={{ ios: "person", android: "person" }}
              size={21}
              tintColor={colors.muted}
            />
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
              style={[styles.input, { color: colors.text }]}
              onFocus={() => setFocused("username")}
              onBlur={() => setFocused("")}
              returnKeyType="next"
              onSubmitEditing={() => passwordInput.current?.focus()}
            />
          </View>
          {missingName && (
            <Text role="alert" style={{ color: colors.error }}>
              Enter a username.
            </Text>
          )}
        </View>
        <View style={styles.group}>
          <Text style={[styles.label, { color: colors.text }]}>Password</Text>
          <View style={fieldStyle("password", missingPassword)}>
            <SymbolView
              name={{ ios: "lock", android: "lock" }}
              size={21}
              tintColor={colors.muted}
            />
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
              style={[styles.input, { color: colors.text }]}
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
                    ? { ios: "eye.slash", android: "visibility_off" }
                    : { ios: "eye", android: "visibility" }
                }
                size={22}
                tintColor={colors.muted}
              />
            </Pressable>
          </View>
          {missingPassword && (
            <Text role="alert" style={{ color: colors.error }}>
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
          <Text role="alert" style={{ color: colors.error }}>
            {error}
          </Text>
        ) : null}
        <Pressable
          testID="Sign In"
          accessibilityRole="button"
          disabled={busy}
          accessibilityState={{ busy, disabled: busy }}
          onPress={submit}
          style={({ pressed }) => [
            buttonStyles.button,
            pressed && buttonStyles.pressed,
            busy && buttonStyles.disabled,
          ]}
        >
          <Text style={buttonStyles.label}>
            {busy ? "Signing in…" : "Sign In"}
          </Text>
        </Pressable>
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
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { flexGrow: 1, padding: 24, gap: 20 },
  intro: { gap: 8, marginVertical: 12 },
  title: {
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: -1,
    color: colors.text,
  },
  subtitle: { fontSize: 17, color: colors.muted },
  group: { gap: 8 },
  label: { fontWeight: "600", fontSize: 15 },
  field: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 13,
    backgroundColor: "#F7FAFF",
    paddingLeft: 16,
  },
  input: {
    flex: 1,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  toggle: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  forgot: {
    alignSelf: "flex-end",
    minHeight: 48,
    justifyContent: "center",
    marginTop: -16,
  },
  link: { color: colors.accent, fontSize: 15, fontWeight: "600" },
  signup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    columnGap: 6,
  },
  prompt: { fontSize: 15, color: colors.muted },
  create: { minHeight: 48, justifyContent: "center" },
});
