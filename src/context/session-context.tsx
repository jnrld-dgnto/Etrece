import { createContext, use, useMemo, useRef, useState, type PropsWithChildren } from "react";

import { defaultProfile, defaults, readResident, type Profile, type Settings } from "@/constants/resident";
import { useStorageState } from "@/hooks/use-storage-state";

const AuthContext = createContext<{
  signIn: (username: string) => Promise<void>;
  signOut: () => Promise<void>;
  saveProfile: (profile: Profile) => Promise<void>;
  saveSettings: (changes: Partial<Settings>) => Promise<void>;
  profile: Profile;
  settings: Settings;
  setGuestLanguage: (language: Settings["language"]) => void;
  session: string | null;
  isLoading: boolean;
  signedOut: boolean;
  clearSignOut: () => void;
} | null>(null);

export function useSession() {
  const value = use(AuthContext);
  if (!value) throw new Error("Missing SessionProvider");
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, stored], setSession] = useStorageState("session");
  const resident = useMemo(() => readResident(stored), [stored]);
  const [signedOut, setSignedOut] = useState(false);
  const [guestLanguage, setGuestLanguage] = useState(defaults.language);
  const writing = useRef(false);

  // A single record makes clearing the session and all preferences one operation.
  async function persist(next: string | null) {
    if (writing.current) throw new Error("A session change is already in progress");
    writing.current = true;
    try {
      await setSession(next);
    } finally {
      writing.current = false;
    }
  }

  return (
    <AuthContext.Provider value={{
      signIn: async (name) => {
        await persist(JSON.stringify({ username: name.trim(), settings: { ...defaults, language: guestLanguage } }));
        setSignedOut(false);
        setGuestLanguage(defaults.language);
      },
      signOut: async () => {
        setSignedOut(true);
        try {
          await persist(null);
        } catch (error) {
          setSignedOut(false);
          throw error;
        }
      },
      signedOut,
      clearSignOut: () => setSignedOut(false),
      saveProfile: (profile) => persist(JSON.stringify({ ...resident, profile })),
      saveSettings: (changes) => persist(JSON.stringify({
        ...resident, settings: { ...resident?.settings, ...changes },
      })),
      profile: resident?.profile ?? defaultProfile,
      settings: resident?.settings ?? { ...defaults, language: guestLanguage },
      setGuestLanguage,
      session: resident?.username ?? null,
      isLoading,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
