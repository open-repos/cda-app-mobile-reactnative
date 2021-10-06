import React from "react";
import { View, Text, StyleSheet, Button, TouchableOpacity } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#1E6738",
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
  containRow: {
    display: "flex",
    flexDirection: "row",
  },
});

const ScreenContainer = ({ children }) => (
  <View style={styles.container}>{children}</View>
);

// export const Home = ({ navigation }) => (
//   <ScreenContainer>
//     <Text>Liste des utilisateurs</Text>
//     {/* <Button
//       title="React Native by Example"
//       onPress={() =>
//         navigation.push("Details", { name: "React Native by Example " })
//       }
//     />
//     <Button
//       title="React Native School"
//       onPress={() =>
//         navigation.push("Details", { name: "React Native School" })
//       }
//     />
//     <Button title="Drawer" onPress={() => navigation.toggleDrawer()} /> */}
//   </ScreenContainer>
// );

// export const Details = ({ route }) => (
//   <ScreenContainer>
//     <Text>Details Screen</Text>
//     {route.params.name && <Text>{route.params.name}</Text>}
//   </ScreenContainer>
// );

// export const Search = ({ navigation }) => (
//   <ScreenContainer>
//     <Text>Ecran de recherche</Text>
//     {/* <Button title="Search 2" onPress={() => navigation.push("Search2")} />
//     <Button
//       title="React Native School"
//       onPress={() => {
//         navigation.navigate("Home", {
//           screen: "Details",
//           params: { name: "React Native School" },
//         });
//       }}
//     /> */}
//   </ScreenContainer>
// );

// export const Search2 = () => (
//   <ScreenContainer>
//     <Text>Search2 Screen</Text>
//   </ScreenContainer>
// );

// export const Profile = ({ navigation }) => {
//   //   const { signOut } = React.useContext(AuthContext);

//   return (
//     <ScreenContainer>
//       <Text>Profile Screen</Text>
//       {/* <Button title="Drawer" onPress={() => navigation.toggleDrawer()} /> */}
//       <Button
//         title="Sign Out"
//         onPress={() => {
//           navigation.navigate("Login");
//         }}
//       />
//     </ScreenContainer>
//   );
// };

export const Splash = () => (
  <ScreenContainer>
    <Text>Loading...</Text>
  </ScreenContainer>
);

// export const Login = ({ navigation }) => {
//   //   const { signIn } = React.useContext(AuthContext);

//   return (
//     <ScreenContainer>
//       <Text>Ecran de connexion</Text>
//       <Button
//         title="Se connecter"
//         onPress={() => navigation.push("HomeTabs")}
//       />
//       <Button
//         title="Creer un compte"
//         onPress={() => navigation.push("Register")}
//       />
//     </ScreenContainer>
//   );
// };

// export const Register = ({ navigation }) => {
//   //   const { signUp } = React.useContext(AuthContext);

//   return (
//     <ScreenContainer>
//       <Text>Create Account Screen</Text>
//       <Button title="S'enregistrer" onPress={() => signUp()} />
//       <View style={styles.containRow}>
//         <Text style={{ color: "black" }}>Déjà Inscrit ?</Text>
//         <TouchableOpacity
//           onPress={() => {
//             navigation.navigate("Login");
//           }}
//         >
//           {/* <View
//           style={{
//             backgroundColor: "#FE434C",
//             alignItems: "center",
//             justifyContent: "center",
//             borderRadius: 10,
//             width: 240,
//             marginTop: 30,
//             height: 40,
//           }}
//         > */}
//           {/* </View> */}
//           <Text style={{ color: "blue" }}> Se connecter</Text>
//         </TouchableOpacity>
//       </View>
//     </ScreenContainer>
//   );
// };
