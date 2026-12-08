import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import SendButton from "./SendButton";
import SocialCircle from "./SocialCircle";
import { s, vs } from "react-native-size-matters";

interface SocialSection {
  title: string;
  icon: React.ReactNode;
}

const SocialSection: FC<SocialSection> = ({ title, icon }) => {
  return (
    <View style={styles.socialBx}>
      {/* <SocialCircle /> */}
      <View style={styles.socialIcon}>{icon}</View>

      <Text style={styles.text}>{title}</Text>

      <SendButton />
    </View>
  );
};

export default SocialSection;

const styles = StyleSheet.create({
  socialBx: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomColor: "#E4E6E8",
    borderBottomWidth: 1,
    paddingVertical: vs(15),
  },
  text: {
    flex: 1,
    marginStart: s(14),
    color: "#8083A3",
    fontSize: s(14),
    textTransform: "capitalize",
  },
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
