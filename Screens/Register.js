// Components/Register.js

import React from "react";
import { View, TextInput, Button } from "react-native";

class Register extends React.Component {
  render() {
    return (
      <View>
        <TextInput placeholder="Email utilisateurs" />
        <Button title="S'enregistrer" onPress={() => {}} />
      </View>
    );
  }
}
