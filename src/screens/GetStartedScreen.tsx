import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import MainButton from "../components/MainButton";
import { LinearGradient } from "expo-linear-gradient";

const GetStartedScreen = () => {
  return (
    <View style={styles.startedContainer}>
      <Image
        style={styles.bgImage}
        source={require("./../assets/images/started-bg.jpg")}
        resizeMode="cover"
      />
      {/* Overlay */}
      {/* <View style={styles.overlayBg} /> */}
      <LinearGradient
        colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.45)", "rgba(0,0,0,0.8)"]}
        locations={[0, 0.45, 1]}
        style={styles.overlayBg}
      />

      {/*  */}
      <View style={styles.contentBx}>
        <Text style={styles.titleText}>
          you want{"\n"}
          authentic, here{"\n"}
          you go!
        </Text>

        <Text style={styles.findText}>Find it here, buy it now!</Text>

        <View style={styles.btnContainer}>
          <MainButton
            text="get started"
            style={styles.startBtn}
            textStyle={styles.startBtnText}
          />
        </View>
      </View>
    </View>
  );
};

export default GetStartedScreen;

const styles = StyleSheet.create({
  startedContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  bgImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  overlayBg: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    //backgroundColor: "#000",
  },
  contentBx: {
    width: "100%",
    paddingHorizontal: s(40),
    paddingBottom: vs(40),
  },
  titleText: {
    color: "#fff",
    fontSize: s(28),
    alignSelf: "center",
    textAlign: "center",
    textTransform: "capitalize",
    fontFamily: "Poppins-SemiBold",
  },
  findText: {
    color: "#F2F2F2",
    alignSelf: "center",
    fontSize: s(14),
    marginTop: s(5),
    textAlign: "center",
    fontFamily: "Poppins-Regular",
  },
  //Button
  btnContainer: {
    marginTop: s(40),
  },
  startBtn: {
    height: s(55),
    borderRadius: s(8),
    paddingVertical: 0,
    borderWidth: 0,
    borderColor: "#F83758",
    backgroundColor: "#F83758",
  },
  startBtnText: {
    color: "#fff",
    fontSize: s(18),
    textTransform: "capitalize",
    fontFamily: "Poppins-Medium",
  },
});
