import { BottomSheet, RNHostView } from "@expo/ui";
import { Image } from "expo-image";
import * as Linking from "expo-linking";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { fontFamily } from "@/constants/theme";
import { themed, usePalette } from "@/hooks/use-palette";

export type DashboardPanel = "weather" | "hotlines";

type Hotline = { name: string; number: string };
type WeatherData = {
  city: string;
  temperature: string;
  conditions: string;
  humidity: string;
  rainChance: string;
  windSpeed: string;
};

function confirmDial({ name, number }: Hotline) {
  Alert.alert(
    "Open phone dialer?",
    `${name} • ${number}\nThis demo number cannot reach emergency services.`,
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Open dialer",
        onPress: async () => {
          try {
            await Linking.openURL("tel:" + number.replaceAll(" ", ""));
          } catch {
            Alert.alert(
              "Dialer unavailable",
              "This device could not open the phone app.",
            );
          }
        },
      },
    ],
  );
}

function Hotlines({ hotlines }: { hotlines: readonly Hotline[] }) {
  const styles = useStyles();
  return (
    <>
      <Text style={styles.warning}>
        Demo only. These numbers cannot reach emergency services.
      </Text>
      {hotlines.map((contact) => (
        <View key={contact.number} style={styles.row}>
          <View style={styles.copy}>
            <Text style={styles.value}>{contact.name}</Text>
            <Text style={styles.detail}>{contact.number}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={"Call demo number for " + contact.name}
            onPress={() => confirmDial(contact)}
            style={({ pressed }) => [styles.call, pressed && styles.pressed]}
          >
            <Text style={styles.link}>Call</Text>
          </Pressable>
        </View>
      ))}
    </>
  );
}

function Weather({ weather }: { weather: WeatherData }) {
  const styles = useStyles();
  return (
    <>
      <View style={styles.summary}>
        <Image
          source={require("@/assets/images/weather.png")}
          style={styles.weatherIcon}
        />
        <View style={styles.copy}>
          <Text style={styles.value}>{weather.city}</Text>
          <Text style={styles.detail}>
            {weather.temperature} · {weather.conditions}
          </Text>
        </View>
      </View>
      {[
        ["Humidity", weather.humidity],
        ["Chance of rain", weather.rainChance],
        ["Wind speed", weather.windSpeed],
      ].map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={styles.detail}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
      <Text style={styles.note}>Sample weather data</Text>
    </>
  );
}

export function DashboardSheet({
  weather,
  hotlines,
  panel,
  visible,
  onClose,
}: {
  weather: WeatherData;
  hotlines: readonly Hotline[];
  panel: DashboardPanel;
  visible: boolean;
  onClose: () => void;
}) {
  const colors = usePalette();
  const isWeather = panel === "weather";
  const styles = useStyles();
  return (
    <BottomSheet
      isPresented={visible}
      onDismiss={onClose}
      containerColor={colors.surface}
      snapPoints={["half", "full"]}
      contentPadding={0}
    >
      <RNHostView>
        <ScrollView nestedScrollEnabled contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.heading}>
              {isWeather ? "Weather" : "Emergency Hotlines"}
            </Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              hitSlop={8}
              style={({ pressed }) => [styles.close, pressed && styles.pressed]}
            >
              <Text style={styles.link}>Close</Text>
            </Pressable>
          </View>
          {isWeather ? (
            <Weather weather={weather} />
          ) : (
            <Hotlines hotlines={hotlines} />
          )}
        </ScrollView>
      </RNHostView>
    </BottomSheet>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: 22,
      paddingBottom: 52,
      width: "100%",
      maxWidth: 600,
      alignSelf: "center",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      marginBottom: 12,
    },
    heading: {
      fontFamily,
      color: colors.text,
      fontSize: 22,
      fontWeight: "700",
      flexShrink: 1,
    },
    close: { minHeight: 44, justifyContent: "center" },
    link: { fontFamily, color: colors.accent, fontWeight: "600", fontSize: 16 },
    pressed: { opacity: 0.6 },
    row: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 15,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
    },
    value: { fontFamily, fontWeight: "600", color: colors.text, fontSize: 16 },
    detail: { fontFamily, color: colors.muted, fontSize: 15 },
    note: { fontFamily, color: colors.muted, fontSize: 13, marginTop: 14 },
    copy: { flex: 1, gap: 4 },
    weatherIcon: { width: 70, height: 70 },
    summary: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      backgroundColor: colors.weather,
      borderRadius: 18,
      padding: 14,
    },
    warning: {
      fontFamily,
      fontSize: 14,
      lineHeight: 20,
      color: colors.error,
      backgroundColor: colors.hotlines,
      padding: 12,
      borderRadius: 12,
    },
    call: {
      minHeight: 44,
      justifyContent: "center",
      paddingHorizontal: 20,
      backgroundColor: colors.canvas,
      borderRadius: 22,
    },
  }),
);
