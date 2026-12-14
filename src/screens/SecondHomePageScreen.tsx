import { StyleSheet, Text, View } from "react-native";
import React from "react";
import TopHeader from "../components/TopHeader";
import { s, vs } from "react-native-size-matters";
import { HelloIcon } from "../assets/images/icons";
import GetNowCard from "../components/GetNowCard";
import GetNowList from "../components/GetNowList";

const SecondHomePageScreen = () => {
  return (
    <View style={styles.homeContainer}>
      {/* Top header */}
      <View style={styles.headerContainer}>
        <TopHeader />
      </View>

      {/* Hello */}
      <View style={styles.helloContainer}>
        <View style={styles.titleBx}>
          <Text style={styles.helloTitle}>hello user</Text>
          <HelloIcon style={styles.helloIcon} />
        </View>
        <Text style={styles.startText}>Let's start shopping!</Text>
      </View>

      {/*  */}
      <View style={styles.getNowContainer}>
        <GetNowList />
      </View>
    </View>
  );
};

export default SecondHomePageScreen;

const styles = StyleSheet.create({
  homeContainer: {},
  headerContainer: {
    paddingHorizontal: s(16),
  },
  helloContainer: {
    paddingHorizontal: s(16),
    marginTop: vs(20),
  },
  helloTitle: {
    color: "#000",
    textTransform: "capitalize",
    fontFamily: "Montserrat-Bold",
    fontSize: s(18),
  },
  startText: {
    fontFamily: "Poppins-Medium",
    color: "#8e8e8e",
    fontSize: s(12),
  },
  helloIcon: {
    marginStart: s(5),
  },
  titleBx: {
    flexDirection: "row",
    alignItems: "center",
  },
  getNowContainer: {
    paddingStart: s(16),
    marginTop: vs(10),
  },
});
