import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "@/components/empty-state";

export default function DigitalId() {
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
        <EmptyState title="Digital ID" message="Coming soon"
          icon={require("@/assets/images/dashboard/id.svg")} />
      </ScrollView>
    </SafeAreaView>
  );
}
