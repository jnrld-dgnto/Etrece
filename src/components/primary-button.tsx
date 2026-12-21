import { Platform, Pressable, StyleSheet, Text } from "react-native";

import { colors, fontFamily, sizing } from "@/constants/theme";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
  borderRadius?: number;
};

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  testID,
  borderRadius,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled, busy: disabled }}
      disabled={disabled}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        Platform.OS !== "android" && borderRadius != null && { borderRadius },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    minHeight: sizing.controlHeight,
    borderRadius: Platform.OS === "web" ? 8 : sizing.controlHeight / 2,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { backgroundColor: colors.accentPressed },
  disabled: { opacity: 0.5 },
  label: {
    fontFamily,
    fontSize: Platform.OS === "ios" ? 17 : 14,
    fontWeight: "500",
    textAlign: "center",
    color: colors.surface,
  },
});
