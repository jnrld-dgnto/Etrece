import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

import { SplashScreenController } from "@/components/splash-screen-controller";
import { darkColors, fontFamily, lightColors } from "@/constants/theme";
import { SessionProvider, useSession } from "@/context/session-context";
import { usePalette } from "@/hooks/use-palette";

export const unstable_settings = { anchor: "index" };

// Native builds embed these faces through the expo-font plugin in app.json.
const webFonts =
  process.env.EXPO_OS === "web"
    ? [
        {
          fontFamily,
          fontDefinitions: [
            {
              path: require("@/assets/fonts/Inter_18pt-Regular.ttf"),
              weight: 400,
            },
            {
              path: require("@/assets/fonts/Inter_18pt-Medium.ttf"),
              weight: 500,
            },
            {
              path: require("@/assets/fonts/Inter_18pt-SemiBold.ttf"),
              weight: 600,
            },
            {
              path: require("@/assets/fonts/Inter_18pt-Bold.ttf"),
              weight: 700,
            },
          ],
        },
      ]
    : [];

export default function Root() {
  const [loaded, error] = useFonts(webFonts);
  if (!loaded && !error) return null;

  return (
    <SessionProvider>
      <SplashScreenController />
      <RootLayout />
    </SessionProvider>
  );
}

function RootLayout() {
  const { session, isLoading, signedOut } = useSession();
  const colors = usePalette();
  const surface = colors.dark ? styles.darkSurface : styles.surface;
  if (isLoading) return null;

  return (
    <Stack
      key={session ?? "guest"}
      screenOptions={{
        headerShown: false,
        headerStyle: surface,
        headerTintColor: colors.accent,
        headerTitleStyle: colors.dark ? styles.darkTitle : styles.title,
        headerBackTitleStyle: styles.backTitle,
        contentStyle: surface,
        statusBarStyle: colors.dark ? "light" : "dark",
      }}
    >
      <Stack.Protected guard={!session}>
        <Stack.Screen
          name="index"
          options={{ statusBarStyle: signedOut ? "dark" : "light" }}
        />
        <Stack.Screen name="sign-in" options={{ statusBarStyle: "dark" }} />
      </Stack.Protected>

      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="settings"
          options={{
            headerShown: true,
            title: "Settings",
            headerBackTitle: "Profile",
          }}
        />
        <Stack.Screen
          name="about"
          options={{
            headerShown: true,
            title: "About",
            headerBackTitle: "Profile",
          }}
        />
        <Stack.Screen
          name="edit-profile"
          options={{
            headerShown: true,
            title: "Edit profile",
            headerBackTitle: "Back",
          }}
        />
        <Stack.Screen
          name="search"
          options={{
            headerShown: true,
            title: "Search",
            headerBackTitle: "Back",
          }}
        />
        <Stack.Screen
          name="service"
          options={{
            headerShown: true,
            title: "Service details",
            headerBackTitle: "Back",
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily, color: lightColors.text },
  darkTitle: { fontFamily, color: darkColors.text },
  backTitle: { fontFamily },
  surface: { backgroundColor: lightColors.surface },
  darkSurface: { backgroundColor: darkColors.surface },
});
