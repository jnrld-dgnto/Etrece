import { useLanguage } from "@/hooks/use-language";
import { usePalette } from "@/hooks/use-palette";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "@/components/empty-state";

export default function DigitalId() {
  const { t } = useLanguage();
  const colors = usePalette();
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: colors.surface }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
        <EmptyState title={t("Digital ID")} message={t("Coming soon")}
          icon={require("@/assets/images/dashboard/id.svg")} />
      </ScrollView>
    </SafeAreaView>
  );
}
