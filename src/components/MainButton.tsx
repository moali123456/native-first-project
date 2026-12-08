import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import React, { FC, ReactNode } from "react";
import { s, vs } from "react-native-size-matters";
import AntDesign from "@expo/vector-icons/AntDesign";

interface MainButtonProps {
  text: string;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const MainButton: FC<MainButtonProps> = ({ text, icon, style, textStyle }) => {
  return (
    <TouchableOpacity style={[styles.button, style]}>
      {icon}
      {/* <AntDesign name="plus" size={20} color="#FF7622" /> */}
      <Text style={[styles.btnText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default MainButton;

const styles = StyleSheet.create({
  button: {
    borderWidth: s(2),
    borderRadius: s(10),
    paddingVertical: vs(15),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    //gap: s(5),
  },
  btnText: {
    fontWeight: "600",
    fontSize: s(16),
    textTransform: "uppercase",
    marginStart: s(5),
  },
});
