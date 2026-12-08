import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { s } from "react-native-size-matters";

const UserAvatar = () => {
  return (
    <>
      <Image
        style={styles.avatar}
        source={{
          uri: "https://images.pexels.com/photos/30713977/pexels-photo-30713977.jpeg?_gl=1*kcowru*_ga*MTExNDk0NDA0OC4xNzk2MTExMzE5*_ga_8JE65Q40S6*czE3OTYxOTMzNTEkbzIkZzEkdDE3OTYxOTM2NDckajYwJGwwJGgw",
        }}
      />
    </>
  );
};

export default UserAvatar;

const styles = StyleSheet.create({
  avatar: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
  },
});
