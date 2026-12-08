import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";
import { SendIcon } from "../assets/images/icons";

const SendButton = () => {
  return (
    <TouchableOpacity style={styles.sendCircle}>
      <SendIcon />
    </TouchableOpacity>
  );
};

export default SendButton;

const styles = StyleSheet.create({
  sendCircle: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1077AF",
  },
});
