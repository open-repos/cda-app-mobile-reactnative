import React from "react";
import { StyleSheet, View, Text, Button } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

const ScreenContainer = ({ children }) => (
  <View style={styles.container}>{children}</View>
);

export const Login = ({ navigation }) => {
  //   const { signIn } = React.useContext(AuthContext);

  return (
    <ScreenContainer>
      <Text>Ecran de connexion</Text>
      <Button
        title="Se connecter"
        onPress={() => navigation.push("HomeTabs")}
      />
      <Button
        title="Creer un compte"
        onPress={() => navigation.push("Register")}
      />
    </ScreenContainer>
  );
};
