import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

import { SplashScreenController } from "@/components/splash-screen-controller";
import { darkColors, lightColors } from "@/constants/theme";
import { SessionProvider, useSession } from "@/context/session-context";
import { usePalette } from "@/hooks/use-palette";

export const unstable_settings = { anchor: "index" };

export default function Root() {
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
        headerTintColor: colors.text,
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
  surface: { backgroundColor: lightColors.surface },
  darkSurface: { backgroundColor: darkColors.surface },
});
