import { useSession } from "@/context/session-context";
import Onboarding from "@/screens/onboarding-screen";
import SignIn from "@/screens/sign-in-screen";

export default function Welcome() {
  const { signedOut } = useSession();
  return signedOut ? <SignIn /> : <Onboarding />;
}
