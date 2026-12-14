import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { EyeIcon, LockIcon, UserIcon } from "../assets/images/icons";
import MainButton from "./MainButton";
const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.formContainer}>
      {/* Username input */}
      <View style={styles.inputContainer}>
        {/* <FontAwesome5
          name="user-alt"
          size={20}
          color="#626262"
          style={styles.userIcon}
        /> */}
        <View style={styles.userIcon}>
          <UserIcon />
        </View>

        <TextInput
          style={styles.mainInput}
          keyboardType="default"
          placeholder="Username or Email"
        />
      </View>

      {/* Password input */}
      <View style={styles.inputContainer}>
        {/* <FontAwesome5
          name="lock"
          size={20}
          color="#626262"
          style={styles.userIcon}
        /> */}
        <View style={styles.userIcon}>
          <LockIcon />
        </View>

        <TextInput
          style={styles.mainInput}
          keyboardType="default"
          placeholder="Password"
          secureTextEntry={!showPassword}
        />

        <Pressable
          style={styles.eyeIconBx}
          onPress={() => setShowPassword(!showPassword)}
        >
          <EyeIcon style={styles.eyeIcon} />
        </Pressable>

        <TouchableOpacity>
          <Text style={styles.forgotText}>forgot password?</Text>
        </TouchableOpacity>
      </View>

      {/* Form input */}
      <View style={styles.btnContainer}>
        <MainButton
          text="login"
          style={styles.payBtn}
          textStyle={styles.payBtnText}
        />
      </View>
    </View>
  );
};

export default LoginForm;

const styles = StyleSheet.create({
  formContainer: {
    marginTop: vs(30),
  },
  inputContainer: {
    marginBottom: vs(20),
  },
  mainInput: {
    width: "100%",
    height: s(55),
    borderColor: "#A8A8A9",
    borderWidth: s(1),
    borderRadius: s(8),
    paddingStart: s(40),
    paddingEnd: s(15),
    fontSize: s(13),
    marginBottom: vs(10),
    backgroundColor: "#F3F3F3",
    fontFamily: "Poppins-Medium",
  },
  userIcon: {
    position: "absolute",
    zIndex: 10,
    top: s(16),
    start: s(15),
  },
  eyeIconBx: {
    position: "absolute",
    end: s(15),
    top: vs(19),
  },
  eyeIcon: {
    width: s(30),
    height: s(30),
  },
  forgotText: {
    color: "#F83758",
    marginTop: s(5),
    alignSelf: "flex-end",
    textTransform: "capitalize",
    fontWeight: "600",
    fontFamily: "Poppins-Medium",
  },
  //Button
  btnContainer: {
    marginTop: vs(35),
  },
  payBtn: {
    height: s(55),
    borderRadius: s(8),
    paddingVertical: 0,
    borderWidth: 0,
    borderColor: "#F83758",
    backgroundColor: "#F83758",
  },
  payBtnText: {
    color: "#fff",
    fontSize: s(18),
    textTransform: "capitalize",
    fontFamily: "Poppins-Medium",
  },
});
