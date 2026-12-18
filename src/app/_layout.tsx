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
  const { session, isLoading } = useSession();
  if (isLoading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="index" options={{ statusBarStyle: "light" }} />
        <Stack.Screen name="sign-in" options={{ statusBarStyle: "dark" }} />
      </Stack.Protected>

      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="search" options={{ headerShown: true, title: "Search", headerBackTitle: "Back" }} />
        <Stack.Screen name="service" options={{ headerShown: true, title: "Service details", headerBackTitle: "Back" }} />
      </Stack.Protected>
    </Stack>
  );
}
