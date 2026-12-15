import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const Index = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text>Hello World.</Text>
      <Button
        title="Go to main page"
        onPress={() => router.navigate("/(tabs)/home")}
      ></Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Index;
