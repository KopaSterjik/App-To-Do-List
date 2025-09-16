import { Text, TouchableHighlight, StyleSheet, View } from "react-native";
import React, { useState } from "react";
import Checkbox from "expo-checkbox";

export default function ListItem({ el, onDelete }) {
  const [isChecked, setChecked] = useState(false);

  const handleCheck = (value: boolean) => {
    setChecked(value);
    if (value) {
      onDelete(el.key);
    }
  };

  return (
    <View style={styles.contanier}>
      <Checkbox
        style={styles.chkB}
        value={isChecked}
        onValueChange={handleCheck}
        color={isChecked ? "#0f83f0ff" : undefined}
      />
      <Text style={{ fontSize: 18 }}>{el.text}</Text>
    </View>
  );
}
x;

const styles = StyleSheet.create({
  contanier: {
    padding: 20,
    textAlign: "left",
    borderRadius: 5,
    backgroundColor: "#cfcbcbff",
    marginTop: 20,
    width: "100%",
    marginLeft: 50,
    top: 25,
    right: 50,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  chkB: {
    right: 10,
    borderRadius: 25,
  },
});
