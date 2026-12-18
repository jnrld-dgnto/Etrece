import { filipino, type Message } from "@/constants/filipino";
import { useSession } from "@/context/session-context";

export type Translate = (message: Message) => string;

const english: Translate = (message) => message;
const translateFilipino: Translate = (message) => filipino[message];

export function useLanguage() {
  const { settings } = useSession();
  const isFilipino = settings.language === "Filipino";
  return { t: isFilipino ? translateFilipino : english, isFilipino };
}
