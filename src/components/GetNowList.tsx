import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import GetNowCard from "./GetNowCard";
import { s, vs } from "react-native-size-matters";

const getNowCards = [
  {
    bgColor: "#F17547",
    textStyle: "#F17547",
    btnBg: "#fff",
    text: "20% off during the\n weekend",
  },
];

const GetNowList = () => {
  return (
    <View>
      <FlatList
        data={getNowCards}
        renderItem={({ item }) => (
          <GetNowCard
            bgColor={item.bgColor}
            textStyle={item.textStyle}
            btnBg={item.btnBg}
            text={item.text}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardsList}
      />
    </View>
  );
};

export default GetNowList;

const styles = StyleSheet.create({
  cardsList: {
    gap: s(12),
    paddingEnd: s(20),
    paddingTop: vs(15),
  },
});
