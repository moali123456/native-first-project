import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import LoginForm from "../components/LoginForm";
import SocialLogin from "../components/SocialLogin";

const LoginScreen = () => {
  return (
    <View style={styles.loginContainer}>
      <View>
        {/* Title */}
        <Text style={styles.welcomeTitle}>welcome{"\n"}back!</Text>

        {/* Form */}
        <LoginForm />
      </View>

      {/*  */}
      <View style={styles.socialContainer}>
        <Text style={styles.socialTitle}>- OR continue with -</Text>

        {/* Social */}
        <SocialLogin />

        <View style={styles.createContainer}>
            <Text style={styles.createText}>Create an account</Text>
            <TouchableOpacity>
                <Text style={styles.signupText}>Sign up</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    paddingTop: vs(20),
    paddingBottom: s(25),
    paddingHorizontal: s(16),
    justifyContent: "space-between",
    //backgroundColor: "tomato",
  },
  welcomeTitle: {
    color: "#000",
    fontSize: s(30),
    fontWeight: "900",
    lineHeight: s(40),
    textTransform: "capitalize",
    fontFamily: "Montserrat-Bold",
  },
  socialContainer: {
    marginTop: vs(30),
    justifyContent: "center",
  },
  socialTitle: {
    color: "#575757",
    alignSelf: "center",
    fontSize: s(12),
    fontFamily: "Poppins-Regular",
  },
  createContainer: {
    flexDirection: "row",
    gap: s(5),
    justifyContent: "center",
    marginTop: s(20),
  },
  createText: {
    color: "#575757",
    fontSize: s(14),
  },
  signupText: {
    color: "#F83758",
    fontSize: s(14),
    //textTransform: "capitalize",
    //textDecorationLine: "underline",
    fontFamily: "Poppins-Medium",
    borderBottomWidth: s(1),
    borderColor: "#F83758",
    lineHeight: s(17),
  },
});
