import { StyleSheet } from "react-native";
import { fontFamily } from "@/constants/theme";
import { themed } from "@/hooks/use-palette";

export const useProfileStyles = themed((colors) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  page: { width: "100%", maxWidth: 580, alignSelf: "center", padding: 20, paddingBottom: 52, gap: 18 },
  title: { fontFamily, fontSize: 28, color: colors.text, fontWeight: "700", letterSpacing: -0.7 },
  group: { borderRadius: 18, borderWidth: 1, borderColor: colors.divider, paddingHorizontal: 16 },
  hero: { borderRadius: 20, padding: 18, gap: 8, backgroundColor: colors.canvas, alignItems: "center" },
  avatar: { fontSize: 50, textAlign: "center" },
  name: { fontFamily, color: colors.text, fontWeight: "700", fontSize: 21, textAlign: "center" },
  heading: { fontFamily, color: colors.text, fontWeight: "600", fontSize: 17 },
  label: { fontFamily, color: colors.text, fontSize: 16, fontWeight: "500" },
  hint: { fontFamily, color: colors.muted, fontSize: 14, lineHeight: 20 },
  link: { fontFamily, color: colors.accent, fontWeight: "600", fontSize: 16 },
  field: { gap: 6, paddingVertical: 12 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 54, paddingVertical: 8 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider },
  center: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  error: { color: colors.error, fontFamily, fontSize: 15 },
  pressed: { opacity: 0.6 },
  choices: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  choice: { minWidth: 48, minHeight: 48, padding: 4, borderWidth: 2, borderColor: colors.divider, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  selected: { backgroundColor: colors.canvas, borderColor: colors.accent },
  input: { fontFamily, fontSize: 16, color: colors.text, backgroundColor: colors.field, padding: 14, borderWidth: 1, borderColor: colors.divider, borderRadius: 12 },
}));
