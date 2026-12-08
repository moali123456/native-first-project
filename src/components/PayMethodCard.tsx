import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, ReactNode } from "react";
import { s, vs } from "react-native-size-matters";
import Feather from "@expo/vector-icons/Feather";

interface PayMethodCardProps {
  isSelected?: boolean;
  icon: ReactNode;
  title: string;
  onPress?: ()=> void;
}

const PayMethodCard: FC<PayMethodCardProps> = ({
  isSelected = false,
  icon,
  title,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.cardBx} onPress={onPress}>
      {/* check icon */}
      {isSelected && (
        <View style={styles.checkIcon}>
          <Feather name="check" size={s(13)} color="#fff" />
        </View>
      )}

      <View style={[styles.iconBx, isSelected && styles.selectedCard]}>
        {icon}
      </View>

      <Text style={styles.cardText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PayMethodCard;

const styles = StyleSheet.create({
  cardBx: {
    width: s(85),
  },
  iconBx: {
    width: s(85),
    height: vs(72),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0F5FA",
  },
  cardText: {
    fontSize: s(14),
    color: "#464E57",
    fontWeight: "500",
    marginTop: vs(4),
    textTransform: "capitalize",
    textAlign: "center",
  },
  selectedCard: {
    borderWidth: s(2),
    borderColor: "#FF7622",
    backgroundColor: "#fff",
  },
  checkIcon: {
    width: s(24),
    height: s(24),
    borderRadius: s(12),
    borderWidth: s(2),
    borderColor: "#fff",
    position: "absolute",
    top: s(-11),
    end: s(0),
    zIndex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF7622",
  },
});
