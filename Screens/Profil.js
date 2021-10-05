// Components/Profil.js

import React from "react";
import { View, TextInput, Button } from "react-native";

class Profil extends React.Component {
  render() {
    return (
      <View>
        <TextInput placeholder="Email utilisateurs" />
        <Button title="Rechercher" onPress={() => {}} />
      </View>
    );
  }
}
