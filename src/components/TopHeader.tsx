import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { MenuIcon, SearchIcon } from "../assets/images/icons";
import { s } from "react-native-size-matters";

const TopHeader = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.iconBx}><MenuIcon /></View>

      <View style={styles.iconBx}><SearchIcon /></View>
    </View>
  );
};

export default TopHeader;

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    iconBx: {
        width: s(40),
        height: s(40),
        borderRadius: s(20),
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#D9D9D940",
    },
});
