import {
  createContext,
  use,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

import { useStorageState } from "@/hooks/use-storage-state";

const emptyProfile = {
  avatar: 0,
  email: "",
  mobile: "",
  barangay: "",
  address: "",
};
type Profile = typeof emptyProfile;

export type Settings = {
  appearance: "System default" | "Light" | "Dark";
  requests: boolean;
  announcements: boolean;
  emergencies: boolean;
};

const defaultSettings: Settings = {
  appearance: "System default",
  requests: true,
  announcements: false,
  emergencies: true,
};

type Resident = { username: string; profile: Profile; settings: Settings };

function readResident(raw: string | null): Resident | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    // Older sessions stored only the JSON-encoded username.
    const username = typeof data === "string" ? data : data?.username;
    if (typeof username !== "string" || !username.trim()) return null;

    const profile = { ...emptyProfile };
    const saved = data.profile;
    if ([0, 12, 7, 8, 9, 10, 11].includes(saved?.avatar))
      profile.avatar = saved.avatar;
    // Previous versions also persisted the untouched demo profile on a settings change.
    const wasSample =
      saved?.name !== undefined &&
      saved.email === "juan@example.com" &&
      saved.mobile === "09000000000" &&
      saved.barangay === "San Agustin" &&
      saved.address === "12 Sample Street, Trece Martires City, Cavite";
    if (!wasSample) {
      for (const key of ["email", "mobile", "barangay", "address"] as const) {
        const value = saved?.[key];
        if (typeof value === "string") profile[key] = value.trim();
      }
    }

    const settings = { ...defaultSettings };
    const appearance = data.settings?.appearance;
    if (appearance === "Light" || appearance === "Dark")
      settings.appearance = appearance;
    for (const key of ["requests", "announcements", "emergencies"] as const) {
      const value = data.settings?.[key];
      if (typeof value === "boolean") settings[key] = value;
    }
    return { username: username.trim(), profile, settings };
  } catch {
    return null;
  }
}

const AuthContext = createContext<{
  signIn: (username: string) => Promise<void>;
  signOut: () => Promise<void>;
  saveProfile: (profile: Profile) => Promise<void>;
  saveSettings: (changes: Partial<Settings>) => Promise<void>;
  profile: Profile;
  settings: Settings;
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
  const writing = useRef(false);

  // A single record makes clearing the session and all preferences one operation.
  async function persist(next: string | null) {
    if (writing.current)
      throw new Error("A session change is already in progress");
    writing.current = true;
    try {
      await setSession(next);
    } finally {
      writing.current = false;
    }
  }

  return (
    <AuthContext.Provider
      value={{
        signIn: async (name) => {
          await persist(JSON.stringify({ username: name.trim() }));
          setSignedOut(false);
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
        saveProfile: (profile) =>
          persist(JSON.stringify({ ...resident, profile })),
        saveSettings: (changes) =>
          persist(
            JSON.stringify({
              ...resident,
              settings: { ...resident?.settings, ...changes },
            }),
          ),
        profile: resident?.profile ?? emptyProfile,
        settings: resident?.settings ?? defaultSettings,
        session: resident?.username ?? null,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
