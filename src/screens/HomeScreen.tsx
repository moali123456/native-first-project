import { StyleSheet, Text, View, FlatList } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import TopTabs from "../components/TopTabs";
import MediationCard from "../components/MediationCard";
import { dummyData } from "../data/data";

const HomeScreen = () => {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Meditations</Text>

      <Text style={styles.screenSubTitle}>
        Lorem Ipsum is simply dummy text
      </Text>

      {/* Top Tabs */}
      <TopTabs />

      {/* Mediation */}
      <FlatList
        data={dummyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MediationCard
            imageUrl={item.image}
            title={item.title}
            date={item.date}
          />
        )}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{
          marginBottom: vs(14),
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
            paddingBottom: vs(140),
        }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screenContainer: {
    paddingTop: vs(50),
    paddingHorizontal: s(14),
  },
  screenTitle: {
    color: "#1D150F",
    fontSize: s(20),
    fontWeight: "700",
    textTransform: "capitalize",
    marginBottom: vs(6),
  },
  screenSubTitle: {
    fontSize: s(13),
    color: "#2C2016",
    textTransform: "capitalize",
    marginBottom: vs(16),
  },
});
