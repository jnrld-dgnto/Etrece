import { Platform } from "react-native";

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

export const sizing = {
  formWidth: 540,
  pageWidth: 580,
  pageInset: 20,
  sectionGap: 18,
  cardRadius: 18,
  controlHeight: 56,
  controlRadius: 20,
} as const;

export const fontSize = { caption: 14, body: 16, heading: 17 } as const;

export const lightColors = {
  ...colors,
  dark: false,
  field: "#F5F8FE",
  divider: "#DCE5F2",
  weather: "#E0EFFF",
  requests: "#EDF1FF",
  hotlines: "#FFEBEB",
  dashboard: {
    accent: "#007648",
    soft: "#E6F7EF",
    banner: "#D5F5E6",
    strip: "#F7F9F8",
    sky: "#EDF7FE",
    lavender: "#F1EFFF",
    mint: "#E5F9E1",
    rose: "#FDE9EC",
    line: "#DFE6E2",
    dot: "#ACB7B3",
    ink: "#202D2A",
  },
};
export const darkColors: typeof lightColors = {
  dark: true,
  surface: "#0B1425",
  canvas: "#1A2C48",
  field: "#142139",
  text: "#F4F8FF",
  muted: "#B5C5DC",
  border: "#49617F",
  divider: "#304563",
  accent: "#8ABAFF",
  error: "#FFA6AA",
  weather: "#18385E",
  requests: "#252F53",
  hotlines: "#492536",
  dashboard: {
    accent: "#62E5A8",
    soft: "#153C35",
    banner: "#154839",
    strip: "#112332",
    sky: "#18384B",
    lavender: "#2A2C4D",
    mint: "#183B31",
    rose: "#472634",
    line: "#354F56",
    dot: "#778F8E",
    ink: "#F4F8FF",
  },
};
