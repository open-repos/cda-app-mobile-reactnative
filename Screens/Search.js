import React from "react";
import { StyleSheet, View, Text } from "react-native";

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

export const Search = ({ navigation }) => (
  <ScreenContainer>
    <Text>Ecran de recherche</Text>
    {/* <Button title="Search 2" onPress={() => navigation.push("Search2")} />
      <Button
        title="React Native School"
        onPress={() => {
          navigation.navigate("Home", {
            screen: "Details",
            params: { name: "React Native School" },
          });
        }}
      /> */}
  </ScreenContainer>
);
