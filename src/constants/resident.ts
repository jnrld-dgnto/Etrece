// IDs are persisted independently of picker order. IDs 1–6 belonged to retired emojis.
export const avatars = [
  { id: 0, name: "city" },
  { id: 12, name: "varsity" },
  { id: 7, name: "coral" },
  { id: 8, name: "lilac" },
  { id: 9, name: "emerald" },
  { id: 10, name: "amber" },
  { id: 11, name: "navy" },
] as const;
export type Portrait = (typeof avatars)[number]["name"];
export const appearances = ["System default", "Light", "Dark"] as const;
export const languages = ["English", "Filipino"] as const;

export const defaultProfile = {
  avatar: 0,
  name: "Juan Dela Cruz",
  email: "juan@example.com",
  mobile: "09000000000",
  barangay: "San Agustin",
  address: "12 Sample Street, Trece Martires City, Cavite",
};

export type Profile = typeof defaultProfile;
export type Settings = {
  appearance: (typeof appearances)[number];
  language: (typeof languages)[number];
  requests: boolean;
  announcements: boolean;
  emergencies: boolean;
};

export const defaults: Settings = {
  appearance: "System default",
  language: "English",
  requests: true,
  announcements: false,
  emergencies: true,
};

export type Resident = { username: string; profile: Profile; settings: Settings };

export function readResident(raw: string | null): Resident | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    // Earlier releases stored only the JSON-encoded sign-in name.
    const username = typeof data === "string" ? data : data?.username;
    if (typeof username !== "string" || !username.trim()) return null;
    const profile = { ...defaultProfile };
    const settings = { ...defaults };
    for (const key of ["name", "email", "mobile", "barangay", "address"] as const) {
      const value = data.profile?.[key];
      if (typeof value === "string" && value.trim()) profile[key] = value.trim();
    }
    const avatar = data.profile?.avatar;
    if (avatars.some(({ id }) => id === avatar)) profile.avatar = avatar;
    const saved = data.settings;
    if (appearances.includes(saved?.appearance)) settings.appearance = saved.appearance;
    if (languages.includes(saved?.language)) settings.language = saved.language;
    for (const key of ["requests", "announcements", "emergencies"] as const) {
      if (typeof saved?.[key] === "boolean") settings[key] = saved[key];
    }
    return { username: username.trim(), profile, settings };
  } catch {
    return null;
  }
}
