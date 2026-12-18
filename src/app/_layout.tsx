import { useLanguage } from "@/hooks/use-language";
import { usePalette } from "@/hooks/use-palette";
import { Stack } from "expo-router";

import { SplashScreenController } from "@/components/splash-screen-controller";
import { SessionProvider, useSession } from "@/context/session-context";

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
  const { t } = useLanguage();
  const { session, isLoading, signedOut } = useSession();
  const colors = usePalette();
  if (isLoading) return null;

  return (
    <Stack key={session ?? "guest"} screenOptions={{ headerShown: false, headerStyle: { backgroundColor: colors.surface }, headerTintColor: colors.text, contentStyle: { backgroundColor: colors.surface }, statusBarStyle: colors.dark ? "light" : "dark" }}>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="index" options={{ statusBarStyle: signedOut ? "dark" : "light" }} />
        <Stack.Screen name="sign-in" options={{ statusBarStyle: "dark" }} />
      </Stack.Protected>

      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="settings" options={{ headerShown: true, title: t("Settings"), headerBackTitle: t("Profile") }} />
        <Stack.Screen name="about" options={{ headerShown: true, title: t("About"), headerBackTitle: t("Profile") }} />
        <Stack.Screen name="edit-profile" options={{ headerShown: true, title: t("Edit profile"), headerBackTitle: t("Profile") }} />
        <Stack.Screen name="search" options={{ headerShown: true, title: t("Search"), headerBackTitle: t("Back") }} />
        <Stack.Screen name="service" options={{ headerShown: true, title: t("Service details"), headerBackTitle: t("Back") }} />
      </Stack.Protected>
    </Stack>
  );
}
