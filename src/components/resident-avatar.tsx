import { Image } from "expo-image";
import { StyleSheet } from "react-native";

const portraits: Record<number, number> = {
  0: require("@/assets/images/dashboard/city-avatar.png"),
  12: require("@/assets/images/dashboard/avatar-varsity.png"),
  7: require("@/assets/images/dashboard/avatar-coral.png"),
  8: require("@/assets/images/dashboard/avatar-lilac.png"),
  9: require("@/assets/images/dashboard/avatar-emerald.png"),
  10: require("@/assets/images/dashboard/avatar-amber.png"),
  11: require("@/assets/images/dashboard/avatar-navy.png"),
};

export function ResidentAvatar({
  id,
  size,
}: {
  id: number;
  size: keyof typeof styles;
}) {
  return (
    <Image
      source={portraits[id] ?? portraits[0]}
      accessible={false}
      style={styles[size]}
    />
  );
}

const styles = StyleSheet.create({
  32: { width: 32, height: 32, borderRadius: 16 },
  36: { width: 36, height: 36, borderRadius: 18 },
  60: { width: 60, height: 60, borderRadius: 30 },
});
