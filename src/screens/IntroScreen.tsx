import { StyleSheet, View } from "react-native";
import React from "react";
import FoodLogo from "../assets/images/FoodLogo";
import EllipseSplash from "../assets/images/EllipseSplash";

const IntroScreen = () => {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <FoodLogo />

      {/* Ellipse */}
      <EllipseSplash style={styles.ellipseImg} />
    </View>
  );
};

export default IntroScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  logoImg: {
    // width: 80,
    // height: 80,
  },
  ellipseImg: {
    position: "absolute",
    bottom: 0,
    insetInlineEnd: 0,
  },
});
