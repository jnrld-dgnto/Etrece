import { useLanguage } from "@/hooks/use-language";
import { LanguageToggle } from "@/components/language-toggle";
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

import { buttonStyles, colors, fontFamily } from "@/constants/theme";
import { useSession } from "@/context/session-context";


export default function SignIn() {
  const { t } = useLanguage();
  function comingSoon() { Alert.alert(t("Coming soon")); }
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
        t("Couldn’t save your session. Check device storage and try again."),
      );
      setBusy(false);
    }
  }

  function fieldStyle(name: string, invalid: boolean) {
    const borderColor = focused === name ? colors.accent : "transparent";
    return [
      styles.field,
      { borderColor: invalid ? colors.error : borderColor },
    ];
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("Back")} disabled={busy}
          onPress={() => { if (signedOut) clearSignOut(); else router.dismissTo("/"); }}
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
        <LanguageToggle disabled={busy} />
        </View>
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={styles.title}>
            {t("Sign in")}</Text>
          <Text style={styles.subtitle}>
            {t("Sign in to access your Etrece account.")}</Text>
        </View>
        <View style={styles.group}>
          <Text style={styles.label}>{t("Username")}</Text>
          <View style={fieldStyle("username", missingName)}>
            <TextInput
              testID="username"
              accessibilityLabel={t("Username")}
              value={username}
              onChangeText={setUsername}
              editable={!busy}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardAppearance="light"
              placeholder={t("Enter your username")}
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
              {t("Enter a username.")}</Text>
          )}
        </View>
        <View style={styles.group}>
          <Text style={styles.label}>{t("Password")}</Text>
          <View style={fieldStyle("password", missingPassword)}>
            <TextInput
              ref={passwordInput}
              testID="password"
              accessibilityLabel={t("Password")}
              value={password}
              onChangeText={setPassword}
              editable={!busy}
              secureTextEntry={!visible}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              keyboardAppearance="light"
              placeholder={t("Enter your password")}
              placeholderTextColor={colors.muted}
              style={styles.input}
              onFocus={() => setFocused("password")}
              onBlur={() => setFocused("")}
              returnKeyType="done"
              onSubmitEditing={submit}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={visible ? t("Hide password") : t("Show password")}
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
              {t("Enter a password.")}</Text>
          )}
        </View>
        <Pressable
          accessibilityRole="link"
          onPress={comingSoon}
          style={styles.forgot}
        >
          <Text style={styles.link}>{t("Forgot Password")}</Text>
        </Pressable>
        {error ? (
          <Text role="alert" style={styles.error}>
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
            styles.action,
            pressed && buttonStyles.pressed,
            busy && buttonStyles.disabled,
          ]}
        >
          <Text style={buttonStyles.label}>
            {busy ? t("Signing in…") : t("Sign In")}
          </Text>
        </Pressable>
        <View style={styles.signup}>
          <Text style={styles.prompt}>{t("Don’t have an account?")}</Text>
          <Pressable
            accessibilityRole="link"
            onPress={comingSoon}
            style={styles.create}
          >
            <Text style={styles.link}>{t("Create Account")}</Text>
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
    maxWidth: 540,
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
    borderRadius: 20,
    backgroundColor: colors.surface,
  },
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
  action: { borderRadius: 20, minHeight: 56 },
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
