import { createContext, use, type PropsWithChildren } from "react";

import { useStorageState } from "@/hooks/use-storage-state";

const AuthContext = createContext<{
  signIn: (username: string) => Promise<void>;
  signOut: () => Promise<void>;
  session: string | null;
  isLoading: boolean;
} | null>(null);

// Use this hook to access the user info.
export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }

  return value;
}

function readUsername(stored: string | null) {
  if (!stored) return null;
  try {
    const name: unknown = JSON.parse(stored);
    return typeof name === "string" && name.trim() ? name.trim() : null;
  } catch {
    // The old placeholder was raw xxx. A real username is a JSON string.
    return null;
  }
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, stored], setSession] = useStorageState("session");

  return (
    <AuthContext.Provider
      value={{
        signIn: (username) => setSession(JSON.stringify(username.trim())),
        signOut: () => setSession(null),
        session: readUsername(stored),
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
