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
