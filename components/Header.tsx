import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import Window from "../components/Window";
import Index from "@/app";

export default function Header({ onAddItem }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [taskText, setTaskText] = useState("");

  const handleSave = () => {
    onAddItem(taskText);
    setModalVisible(false);
    setTaskText("");
  };

  return (
    <View style={styles.main}>
      <Text style={{ fontSize: 34 }}>To-Do List</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={34} color="white"></Ionicons>
        <Window
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSave={handleSave}
          value={taskText}
          onChange={setTaskText}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    top: 25,
  },
  button: {
    backgroundColor: "#0f83f0ff",
    borderRadius: 25,
    right: 25,
    bottom: 3,
    position: "absolute",
  },
});
