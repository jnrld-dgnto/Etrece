import { Pressable, Text } from "react-native";
import { colors, fontFamily } from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { useLanguage } from "@/hooks/use-language";

export function LanguageToggle({ disabled = false }: { disabled?: boolean }) {
  const { t, isFilipino } = useLanguage();
  const { setGuestLanguage } = useSession();
  const next = isFilipino ? "English" : "Filipino";
  return (
    <Pressable disabled={disabled} accessibilityRole="button" accessibilityLabel={t("Change language") + ", " + next}
      onPress={() => setGuestLanguage(next)}
      style={({ pressed }) => ({ alignSelf: "center", padding: 12, minHeight: 44, opacity: pressed ? 0.55 : 1 })}>
      <Text style={{ color: colors.accent, fontFamily, fontSize: 15, fontWeight: "600" }}>{next}</Text>
    </Pressable>
  );
}
