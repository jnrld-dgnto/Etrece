import { Platform, StyleSheet } from "react-native";

export const fontFamily = Platform.OS === "web" ? undefined : "Inter";

export const colors = {
  canvas: "#EFF5FF",
  surface: "#FFFFFF",
  text: "#102446",
  muted: "#576B85",
  border: "#B6C5D9",
  accent: "#155BD6",
  error: "#B42335",
};

export const buttonStyles = StyleSheet.create({
  button: {
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 54,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: colors.accent,
  },
  pressed: { backgroundColor: "#1046AB" },
  disabled: { backgroundColor: "#526A91" },
  label: {
    color: colors.surface,
    fontFamily,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
