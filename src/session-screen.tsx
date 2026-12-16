import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const colors = {
  canvas: "#EFF5FF",
  surface: "#FFFFFF",
  text: "#102446",
  muted: "#576B85",
  border: "#B6C5D9",
  accent: "#155BD6",
  error: "#B42335",
};

export function Brand({ color = colors.text }: { color?: string }) {
  return (
    <View style={styles.brand}>
      <View style={styles.mark}>
        <View style={styles.bar} />
        <View style={[styles.bar, { width: "70%" }]} />
        <View style={styles.bar} />
      </View>
      <Text style={[styles.wordmark, { color }]}>Etrece</Text>
    </View>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  busy?: boolean;
};

export function PrimaryButton({ label, onPress, busy = false }: ButtonProps) {
  return (
    <Pressable
      testID={label}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && { backgroundColor: "#1046AB" },
      ]}
    >
      {busy ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text style={styles.buttonText}>{label}</Text>
      )}
    </Pressable>
  );
}

type ScreenProps = {
  title: string;
  action: string;
  onPress: () => void;
  busy: boolean;
  error: string;
};

export function SessionScreen({
  title,
  action,
  onPress,
  busy,
  error,
}: ScreenProps) {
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
          <Brand color={theme.text} />
          <Text
            accessibilityRole="header"
            style={[styles.title, { color: theme.text }]}
          >
            {title}
          </Text>
          {error ? (
            <Text role="alert" style={{ color: theme.error }}>
              {error}
            </Text>
          ) : null}
          <PrimaryButton label={action} onPress={onPress} busy={busy} />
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
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  mark: {
    width: 40,
    height: 40,
    backgroundColor: colors.accent,
    borderRadius: 13,
    justifyContent: "center",
    paddingHorizontal: 10,
    gap: 4,
  },
  bar: { backgroundColor: "white", height: 4, borderRadius: 2 },
  wordmark: { fontWeight: "700", fontSize: 23, letterSpacing: -0.8 },
  title: { fontSize: 32, fontWeight: "700", letterSpacing: -1 },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 14,
    minHeight: 54,
    padding: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  buttonText: { color: "white", fontSize: 17, fontWeight: "600" },
});
