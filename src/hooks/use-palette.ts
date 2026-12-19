import { useColorScheme } from "react-native";
import { colors } from "@/constants/theme";
import { useSession } from "@/context/session-context";

const light = {
  ...colors, dark: false, field: "#F5F8FE", divider: "#DCE5F2",
  weather: "#E0EFFF", requests: "#EDF1FF", hotlines: "#FFEBEB",
  dashboard: {
    accent: "#007648", soft: "#E6F7EF", banner: "#D5F5E6", strip: "#F7F9F8",
    sky: "#EDF7FE", lavender: "#F1EFFF", mint: "#E5F9E1", rose: "#FDE9EC",
    line: "#DFE6E2", dot: "#ACB7B3", ink: "#202D2A",
  },
};
const dark = {
  dark: true, surface: "#0B1425", canvas: "#1A2C48", field: "#142139",
  text: "#F4F8FF", muted: "#B5C5DC", border: "#49617F", divider: "#304563",
  accent: "#8ABAFF", error: "#FFA6AA", weather: "#18385E",
  requests: "#252F53", hotlines: "#492536",
  dashboard: {
    accent: "#62E5A8", soft: "#153C35", banner: "#154839", strip: "#112332",
    sky: "#18384B", lavender: "#2A2C4D", mint: "#183B31", rose: "#472634",
    line: "#354F56", dot: "#778F8E", ink: "#F4F8FF",
  },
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
