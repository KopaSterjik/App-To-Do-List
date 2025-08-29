import {
  Text,
  View,
  TextInput,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";

export default function Window({ visible, onClose, onSave, value, onChange }) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.contanier}>
        <View style={styles.modal}>
          <Text style={styles.title}> Add new task</Text>
          <TextInput
            style={styles.input}
            placeholder="Kill Bill?????"
            value={value}
            onChangeText={onChange}
          ></TextInput>
          <TouchableOpacity style={styles.addBtn} onPress={onSave}>
            <Text style={styles.addTxt}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeTxt}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  contanier: {
    flex: 1,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1.4,
    shadowRadius: 30,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modal: {
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  addBtn: {
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  closeBtn: {
    backgroundColor: "#9e0606ff",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    top: 2,
  },
  addTxt: { color: "#fff" },
  closeTxt: { color: "#ffffffff" },
});
