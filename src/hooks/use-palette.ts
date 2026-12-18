import { useColorScheme } from "react-native";
import { colors } from "@/constants/theme";
import { useSession } from "@/context/session-context";

const light = {
  ...colors, dark: false, field: "#F5F8FE", divider: "#DCE5F2",
  weather: "#E0EFFF", requests: "#EDF1FF", hotlines: "#FFEBEB",
};
const dark = {
  dark: true, surface: "#0B1425", canvas: "#1A2C48", field: "#142139",
  text: "#F4F8FF", muted: "#B5C5DC", border: "#49617F", divider: "#304563",
  accent: "#8ABAFF", error: "#FFA6AA", weather: "#18385E",
  requests: "#252F53", hotlines: "#492536",
};

export type Palette = typeof light;

export function usePalette(): Palette {
  const { settings } = useSession();
  const system = useColorScheme();
  return (settings.appearance === "System default" ? system === "dark" : settings.appearance === "Dark")
    ? dark : light;
}

// Construct static style sheets once per palette.
export function themed<T>(create: (palette: Palette) => T) {
  const day = create(light);
  const night = create(dark);
  return function useStyles() {
    return usePalette().dark ? night : day;
  };
}
