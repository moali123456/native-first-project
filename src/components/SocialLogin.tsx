import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { AppleIcon, FacebookIcon, GoogleIcon } from "../assets/images/icons";

const SocialLogin = () => {
  return (
    <View style={styles.iconsContainer}>
      {/* icon */}
      <TouchableOpacity style={styles.socialCircle}>
        <GoogleIcon />
      </TouchableOpacity>

      {/* icon */}
      <TouchableOpacity style={styles.socialCircle}>
        <AppleIcon />
      </TouchableOpacity>

      {/* icon */}
      <TouchableOpacity style={styles.socialCircle}>
        <FacebookIcon />
      </TouchableOpacity>
    </View>
  );
};

export default SocialLogin;

const styles = StyleSheet.create({
  iconsContainer: {
    marginTop: vs(15),
    alignItems: "center",
    justifyContent: "center",
    gap: s(10),
    flexDirection: "row",
  },
  socialCircle: {
    width: s(54),
    height: s(54),
    borderWidth: s(1),
    borderColor: "#F83758",
    borderRadius: s(50),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FCF3F6",
  },
});
