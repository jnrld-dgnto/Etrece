import * as SecureStore from "expo-secure-store";
import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";

export async function setStorageItemAsync(key: string, value: string | null) {
  if (Platform.OS === "web") {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } else if (value === null) {
    await SecureStore.deleteItemAsync(key);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
}

export function useStorageState(key: string) {
  const [value, setValue] = useState<string | null>();

  useEffect(() => {
    async function load() {
      try {
        setValue(
          Platform.OS === "web"
            ? localStorage.getItem(key)
            : await SecureStore.getItemAsync(key),
        );
      } catch {
        setValue(null);
      }
    }
    void load();
  }, [key]);

  const save = useCallback(
    async (next: string | null) => {
      await setStorageItemAsync(key, next);
      setValue(next);
    },
    [key],
  );

  return [[value === undefined, value ?? null], save] as const;
}
