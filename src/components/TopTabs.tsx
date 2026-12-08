import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { s, vs } from "react-native-size-matters";

const tabsArr = ["live", "recorded"];
const ACTIVE_BG = "#75563B";
const ACTIVE_TEXT = "#FFFFFF";
const INACTIVE_TEXT = "#2C2016";

const TopTabs = () => {
  const [activeTab, setActiveTab] = useState("live");

  return (
    <View style={styles.tabsBx}>
      {tabsArr.map((tabName) => {
        const isActive = activeTab === tabName;

        return (
          <TouchableOpacity
            key={tabName}
            style={[
              styles.tabButton,
              isActive && { backgroundColor: ACTIVE_BG },
            ]}
            onPress={() => setActiveTab(tabName)}
          >
            <Text
              style={[
                styles.buttonText,
                isActive ? styles.activeText : styles.inActiveText,
              ]}
            >
              {tabName}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  tabsBx: {
    height: vs(44),
    flexDirection: "row",
    borderRadius: s(12),
    alignItems: "center",
    paddingHorizontal: s(6),
    marginBottom: vs(12),
    backgroundColor: "#F5F5F4",
  },
  tabButton: {
    flex: 1,
    height: vs(32),
    borderRadius: s(8),
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: s(14),
    textTransform: "capitalize",
  },
  activeText: {
    color: ACTIVE_TEXT,
    fontWeight: "600",
  },
  inActiveText: {
    color: INACTIVE_TEXT,
  },
});
