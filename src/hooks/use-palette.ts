import { useColorScheme } from "react-native";

import { darkColors, lightColors } from "@/constants/theme";
import { useSession } from "@/context/session-context";

export function usePalette() {
  const { settings } = useSession();
  const system = useColorScheme();
  const dark =
    settings.appearance === "System default"
      ? system === "dark"
      : settings.appearance === "Dark";
  return dark ? darkColors : lightColors;
}
