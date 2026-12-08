import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";

const SocialCircle = () => {
  return (
    <View style={styles.socialIcon}>
      
    </View>
  );
};

export default SocialCircle;

const styles = StyleSheet.create({
  socialIcon: {
    width: s(46),
    height: s(46),
    borderRadius: s(23),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: s(1),
    borderColor: "#E4E6E8",
    backgroundColor: "#fff",
  },
});
