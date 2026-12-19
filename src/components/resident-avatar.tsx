import { Image } from "expo-image";

import { avatars, type Portrait } from "@/constants/resident";

const portraits: Record<Portrait, number> = {
  city: require("@/assets/images/dashboard/city-avatar.png"),
  varsity: require("@/assets/images/dashboard/avatar-varsity.png"),
  coral: require("@/assets/images/dashboard/avatar-coral.png"),
  lilac: require("@/assets/images/dashboard/avatar-lilac.png"),
  emerald: require("@/assets/images/dashboard/avatar-emerald.png"),
  amber: require("@/assets/images/dashboard/avatar-amber.png"),
  navy: require("@/assets/images/dashboard/avatar-navy.png"),
};

export function ResidentAvatar({ id, size }: { id: number; size: number }) {
  const avatar = avatars.find((item) => item.id === id) ?? avatars[0];
  return (
    <Image
      source={portraits[avatar.name]}
      accessible={false}
      style={{ width: size, height: size, borderRadius: size / 2 }}
    />
  );
}
