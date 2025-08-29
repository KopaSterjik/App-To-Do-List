import React, { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "@/components/Header";
import ListItem from "@/components/ListItem";

export default function Index() {
  const [listOfItems, setListOfItems] = useState([
    { text: "Go for a walk", key: "1" },
    { text: "Do smth on React Native", key: "2" },
    { text: "Go to the shop", key: "3" },
    { text: "Sleep (Brr)", key: "4" },
  ]);

  const addItem = (text: string) => {
    setListOfItems((list) => [...list, { text, key: Date.now().toString() }]);
  };

  const deleteItem = (key: string) => {
    setListOfItems((list) => list.filter((item) => item.key != key));
  };

  return (
    <View style={styles.contanier}>
      <View style={styles.main}>
        <Header onAddItem={addItem} />
        <FlatList
          data={listOfItems}
          renderItem={({ item }) => (
            <ListItem el={item} onDelete={deleteItem} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contanier: {
    backgroundColor: "lightgrey",
    flex: 1,
    padding: 20,
  },
  main: {
    borderRadius: 25,
    backgroundColor: "white",
    flex: 1,
    width: "100%",
    alignSelf: "center",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
  },
});
