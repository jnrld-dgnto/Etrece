import { useState } from "react";

import { useSession } from "@/ctx";
import { SessionScreen } from "@/session-screen";

export default function Home() {
  const { session, signOut } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setBusy(true);
    setError("");
    try {
      await signOut();
    } catch {
      setError("Couldn’t clear your saved session. Please try again.");
      setBusy(false);
    }
  }

  return (
    <SessionScreen
      title={`Welcome, ${session}`}
      action="Logout"
      onPress={logout}
      busy={busy}
      error={error}
    />
  );
}
