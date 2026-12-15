import { Button, StyleSheet, Text, View } from "react-native";

import { useSession } from "@/ctx";

const SignIn = () => {
  const { signIn } = useSession();

  return (
    <View style={styles.container}>
      <Text>Login Page</Text>
      <Button
        title="Login"
        onPress={() => {
          signIn();
        }}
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

export default SignIn;
