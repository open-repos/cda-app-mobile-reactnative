import React from "react";
import { StyleSheet, View, Text, Button, TouchableOpacity } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  containRow: {
    display: "flex",
    flexDirection: "row",
  },
});

const ScreenContainer = ({ children }) => (
  <View style={styles.container}>{children}</View>
);

export const Register = ({ navigation }) => {
  //   const { signUp } = React.useContext(AuthContext);

  return (
    <ScreenContainer>
      <Text>Create Account Screen</Text>
      <Button title="S'enregistrer" onPress={() => signUp()} />
      <View style={styles.containRow}>
        <Text style={{ color: "black" }}>Déjà Inscrit ?</Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Login");
          }}
        >
          {/* <View
            style={{
              backgroundColor: "#FE434C",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 10,
              width: 240,
              marginTop: 30,
              height: 40,
            }}
          > */}
          {/* </View> */}
          <Text style={{ color: "blue" }}> Se connecter</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};
