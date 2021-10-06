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

export const Profile = ({ navigation }) => {
  //   const { signOut } = React.useContext(AuthContext);

  return (
    <ScreenContainer>
      <Text>Profile Screen</Text>
      {/* <Button title="Drawer" onPress={() => navigation.toggleDrawer()} /> */}
      <Button
        title="Sign Out"
        onPress={() => {
          navigation.navigate("Login");
        }}
      />
    </ScreenContainer>
  );
};
