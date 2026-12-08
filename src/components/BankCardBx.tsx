import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { BankCardIcon } from "../assets/images/icons";
import LottieView from "lottie-react-native";

const BankCardBx = () => {
  return (
    <View style={styles.bankCard}>
      {/* <BankCardIcon /> */}
      <LottieView
        autoPlay
        style={styles.cardAnimate}
        source={require("./../assets/BankCard.json")}
      />
      <Text style={styles.cardTitle}>No master card added</Text>

      <Text style={styles.cardData}>
        You can add a mastercard and save it for later
      </Text>
    </View>
  );
};

export default BankCardBx;

const styles = StyleSheet.create({
  bankCard: {
    width: "100%",
    paddingVertical: vs(35),
    paddingHorizontal: s(25),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F7F8F9",
  },
  cardTitle: {
    fontSize: s(16),
    color: "#32343E",
    fontWeight: "600",
    marginTop: vs(15),
  },
  cardData: {
    fontSize: s(14),
    color: "#2D2D2D",
    paddingTop: vs(6),
    textAlign: "center",
  },
  cardAnimate: {
    width: s(200),
    height: s(200),
  },
});
