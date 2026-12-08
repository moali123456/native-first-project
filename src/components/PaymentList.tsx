import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import {
  CashIcon,
  MasterCardIcon,
  PaypalIcon,
  VisaIcon,
} from "../assets/images/icons";
import PayMethodCard from "./PayMethodCard";
import { s, vs } from "react-native-size-matters";

const paymentMethods = [
  { label: "Cash", icon: <CashIcon /> },
  { label: "Visa", icon: <VisaIcon /> },
  { label: "Mastercard", icon: <MasterCardIcon /> },
  { label: "PayPal", icon: <PaypalIcon /> },
];

const PaymentList = () => {
  const [selectedMethod, setSelectedMethod] = useState("Cash");

  return (
    <View>
      <FlatList
        data={paymentMethods}
        keyExtractor={(item) => item?.label}
        renderItem={({ item }) => (
          <PayMethodCard
            title={item?.label}
            icon={item?.icon}
            onPress={() => setSelectedMethod(item.label)}
            isSelected={selectedMethod === item.label}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardsList}
      />
    </View>
  );
};

export default PaymentList;

const styles = StyleSheet.create({
  cardsList: {
    gap: s(12),
    paddingEnd: s(20),
    paddingTop: vs(15),
  },
});
