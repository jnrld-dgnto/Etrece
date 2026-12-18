import { usePalette } from "@/hooks/use-palette";
import { Image } from "expo-image";
import { Text, View } from "react-native";
import { fontFamily } from "@/constants/theme";

export function EmptyState({ title, message, icon }: {
  title: string;
  message: string;
  icon: number;
}) {
  const colors = usePalette();
  return (
    <View accessibilityLiveRegion="polite" style={{ alignItems: "center", padding: 24, gap: 10 }}>
      <View style={{ backgroundColor: colors.canvas, padding: 20, borderRadius: 40 }}>
        <Image source={icon} tintColor={colors.accent} style={{ width: 36, height: 36 }} />
      </View>
      <Text accessibilityRole="header" style={{ fontFamily, fontWeight: "700", fontSize: 20, color: colors.text, textAlign: "center" }}>
        {title}
      </Text>
      <Text style={{ fontFamily, fontSize: 15, lineHeight: 22, color: colors.muted, textAlign: "center", maxWidth: 310 }}>
        {message}
      </Text>
    </View>
  );
}
