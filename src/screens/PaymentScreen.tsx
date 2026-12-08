import { StyleSheet, Text, View } from "react-native";
import React from "react";
import BackButton from "../components/BackButton";
import { s, vs } from "react-native-size-matters";
import PaymentList from "../components/PaymentList";
import BankCardBx from "../components/BankCardBx";
import MainButton from "../components/MainButton";
import AntDesign from "@expo/vector-icons/AntDesign";

const PaymentScreen = () => {
  return (
    <View style={styles.containerBx}>
      <View style={styles.headerBx}>
        <BackButton />
        <Text style={styles.titleText}>Payment</Text>
      </View>

      {/* Method Cards */}
      <View style={styles.methodCards}>
        <PaymentList />
      </View>

      {/* Bank Card */}
      <View style={styles.bankContainer}>
        <BankCardBx />
      </View>

      {/* Add new Button */}
      <View style={styles.addBtnContainer}>
        <MainButton
          text="add new"
          style={styles.addBtn}
          textStyle={styles.AddBtnText}
          icon={<AntDesign name="plus" size={20} color="#FF7622" />}
        />
      </View>

      {/* Total */}
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>total</Text>
        <Text style={styles.totalPrice}>$96</Text>
      </View>

      {/* Pay Button */}
      <View style={styles.payBtnContainer}>
        <MainButton
          text="pay & confirm"
          style={styles.payBtn}
          textStyle={styles.payBtnText}
        />
      </View>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  containerBx: {
    flex: 1,
    paddingTop: vs(10),
  },
  headerBx: {
    flexDirection: "row",
    gap: s(12),
    alignItems: "center",
    paddingHorizontal: s(16),
    marginBottom: vs(20),
  },
  titleText: {
    fontSize: s(17),
    color: "#181C2E",
    fontWeight: "600",
  },
  methodCards: {
    paddingStart: s(20),
  },
  bankContainer: {
    paddingHorizontal: s(16),
    paddingTop: vs(30),
  },
  //add button
  addBtnContainer: {
    paddingHorizontal: s(16),
    marginTop: vs(15),
  },
  addBtn: {
    borderColor: "#F0F5FA",
    backgroundColor: "#fff",
  },
  AddBtnText: {
    color: "#FF7622",
  },
  //pay button
  payBtnContainer: {
    marginTop: vs(20),
    paddingHorizontal: s(16),
  },
  payBtn: {
    borderColor: "#FF7622",
    backgroundColor: "#FF7622",
  },
  payBtnText: {
    color: "#fff",
  },
  //total price
  totalContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(10),
    marginTop: vs(30),
    paddingHorizontal: s(16),
  },
  totalText: {
    color: "#A0A5BA",
    fontSize: s(16),
    textTransform: "uppercase",
  },
  totalPrice: {
    color: "#181C2E",
    fontSize: s(21),
  },
});
