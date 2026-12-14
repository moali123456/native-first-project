import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";

interface GetNowCardProps {
  text: string;
  bgColor: string;
  //icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  //textStyle: StyleProp<TextStyle>;
  textStyle: string;
  btnBg: string;
}

const GetNowCard: FC<GetNowCardProps> = ({
  style,
  text,
  textStyle,
  bgColor,
  btnBg,
}) => {
  return (
    <View style={[styles.card, { backgroundColor: bgColor }, style]}>
      <Text style={styles.cardText}>{text}</Text>

      <TouchableOpacity style={[styles.getBtn, {backgroundColor: btnBg}]}>
        <Text style={[styles.btnText, {color: textStyle}]}>get now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default GetNowCard;

const styles = StyleSheet.create({
  card: {
    width: "80%",
    paddingVertical: vs(15),
    paddingHorizontal: s(10),
    borderRadius: s(15),
  },
  cardText: {
    color: "#fff",
    //fontWeight: "600",
    fontSize: s(14),
    textTransform: "uppercase",
    fontFamily: "Poppins-SemiBold",
  },
  getBtn: {
    paddingHorizontal: s(12),
    paddingVertical: vs(5),
    alignSelf: "flex-start",
    borderRadius: s(40),
    marginTop: vs(10),
  },
  btnText: {
    textTransform: "capitalize",
    fontFamily: "Poppins-SemiBold",
  },
});
