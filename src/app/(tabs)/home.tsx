import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const Home = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <Button title="Logout" onPress={() => router.navigate("/")} />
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

export default Home;
