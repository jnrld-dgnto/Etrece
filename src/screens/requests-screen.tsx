import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "@/components/empty-state";

export default function Requests() {
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
        <EmptyState title="My Requests" message="Your requests will appear here."
          icon={require("@/assets/images/dashboard/list.svg")} />
      </ScrollView>
    </SafeAreaView>
  );
}
