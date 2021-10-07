import { StatusBar } from "expo-status-bar";
import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform, StyleSheet, View, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";

import { Icon } from "react-native-elements";
import { FontAwesome } from "@expo/vector-icons";

import { Login } from "./Screens/Login";
import { Profile } from "./Screens/Profile";
import { Register } from "./Screens/Register";
import { Search } from "./Screens/Search";
import { Home } from "./Screens/Home";

import client from "./utils/api";
import { addXsrfToken } from "./utils/api";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs({ navigation }) {
  const AsyncAlert = async () =>
    new Promise((resolve) => {
      Alert.alert(
        "Déconnexion",
        "Message",
        [
          {
            text: "ok",
            onPress: () => {
              resolve("YES");
            },
          },
        ],
        { cancelable: false }
      );
    });

  const userLogout = async () => {
    try {
      AsyncStorage.getItem("token").then((token) => {
        console.log("Token", token);
      });

      await AsyncStorage.removeItem("token").then(() => {});

      // await AsyncAlert();
      navigation.navigate("Login");
    } catch (error) {
      console.log("AsyncStorage error: " + error.message);
    }
  };

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: "#FF5733",
        tabBarLabelPosition: "below-icon",
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={({ navigation }) => ({
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          ),
          headerRight: () => (
            <Icon
              onPress={() => userLogout()}
              type="ionicon"
              name={Platform.OS === "ios" ? "ios-exit" : "md-exit"}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={({ navigation }) => ({
          tabBarLabel: "Search",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="search" color={color} size={size} />
          ),
          headerRight: () => (
            <Icon
              onPress={() => userLogout()}
              type="ionicon"
              name={Platform.OS === "ios" ? "ios-exit" : "md-exit"}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Profil"
        component={Profile}
        options={({ navigation }) => ({
          tabBarLabel: "Profil",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          ),
          headerRight: () => (
            <Icon
              onPress={() => userLogout()}
              type="ionicon"
              name={Platform.OS === "ios" ? "ios-exit" : "md-exit"}
            />
          ),
        })}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  async function checkRequestAuthMe() {
    try {
      const token = await AsyncStorage.getItem("token");
      console.log("token", token);
      const value = await addXsrfToken(token);
      console.log("addXsrfToken", value);
      const response = await client.get("auth/me");
      console.log("réponse", response);
      if (response.status === 200) {
        console.log("réponse 200 pour la requete auth/me", response);

        setIsLogin(true);
        navigation.navigate("HomeTabs");
      }
    } catch (err) {
      console.log("ERREUR", err);
    }
  }

  const [mounted, setMounted] = useState(false);

  if (!mounted) {
    checkRequestAuthMe();
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    // <View style={styles.main_container}>
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen
          options={{ headerShown: false }}
          name="Login"
          component={Login}
        />
        <Stack.Screen
          options={{ headerShown: true }}
          name="Register"
          component={Register}
        />
        <Stack.Screen
          options={{
            headerShown: false,
          }}
          name="HomeTabs"
          component={HomeTabs}
        />
      </Stack.Navigator>
    </NavigationContainer>
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    paddingLeft: 5,
  },
});
