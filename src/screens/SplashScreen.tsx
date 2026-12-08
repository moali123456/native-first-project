import { StyleSheet, Text, View } from "react-native";
import React from "react";
import SplashLogo from "../assets/images/SplashLogo";
import { s } from "react-native-size-matters";

const SplashScreen = () => {
  return (
    <View style={styles.mainContainer}>
      <SplashLogo width="60%" />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});
