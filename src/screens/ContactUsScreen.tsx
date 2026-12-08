import { StyleSheet, Text, View } from "react-native";
import React from "react";
import UserAvatar from "../components/UserAvatar";
import BackButton from "../components/BackButton";
import { s, vs } from "react-native-size-matters";
import SocialSection from "../components/SocialSection";
import { FontAwesome, AntDesign, FontAwesome5 } from "@expo/vector-icons";

const ContactUsScreen = () => {
  return (
    <View style={styles.avatarBx}>
      {/* Header */}
      <View style={styles.headerBx}>
        <BackButton />
        <UserAvatar />
      </View>

      {/*  */}
      <Text style={styles.screenTitle}>Contact Us</Text>

      {/* Social Section */}
      <View style={styles.socialBx}>
        <Text style={styles.sectionTitle}>Social Media Platforms</Text>
        <SocialSection
          title="WhatsApp"
          icon={<FontAwesome name="whatsapp" size={24} color="#178AD9" />}
        />
        <SocialSection
          title="Twitter"
          icon={<AntDesign name="x" size={24} color="#178AD9" />}
        />
        <SocialSection
          title="Instagram"
          icon={<FontAwesome name="instagram" size={24} color="#178AD9" />}
        />
        <SocialSection
          title="snap chat"
          icon={<FontAwesome name="snapchat-ghost" size={24} color="#178AD9" />}
        />
        <SocialSection
          title="Tik Tok"
          icon={<FontAwesome5 name="tiktok" size={24} color="#178AD9" />}
        />
      </View>
    </View>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create({
  avatarBx: {
    marginTop: vs(50),
    paddingHorizontal: s(16),
  },
  headerBx: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  socialBx: {
    marginTop: s(15),
    borderRadius: s(14),
    paddingVertical: vs(15),
    paddingHorizontal: s(18),
    backgroundColor: "#F5F5FA",
  },
  sectionTitle: {
    fontSize: s(16),
    fontWeight: "600",
  },
  screenTitle: {
    fontSize: s(24),
    fontWeight: "700",
    marginTop: vs(15),
    marginStart: s(15),
  },
});
