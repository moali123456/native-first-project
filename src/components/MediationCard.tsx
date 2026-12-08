import { Image, StyleSheet, Text, View, Dimensions } from "react-native";
import React, { FC } from "react";
import { s, vs } from "react-native-size-matters";
import { VideoIcon } from "../assets/images/icons";

const phoneWidth = Dimensions.get("window").width;
const cardWidth = (phoneWidth - s(14) * 3) / 2;

interface MediationCardProps {
  imageUrl: string;
  title: string;
  date: string;
}

const MediationCard: FC<MediationCardProps> = ({ imageUrl, title, date }) => {
  return (
    <View style={styles.cardBx}>
      {/* Overlay */}
      <View style={styles.overlay} />

      <View style={styles.liveBadge}>
        <Text style={styles.liveText}>Live</Text>
      </View>

      <Image
        source={{
          uri: imageUrl,
        }}
        style={styles.cardImg}
      />

      <View style={styles.cardContent}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.infoBx}>
          <VideoIcon />
          <Text style={styles.dateText}>{date}</Text>
        </View>
      </View>
    </View>
  );
};

export default MediationCard;

const styles = StyleSheet.create({
  cardBx: {
    width: cardWidth,
    height: vs(145),
    borderRadius: s(12),
    overflow: "hidden",
  },
  cardImg: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.7,
  },
  cardContent: {
    position: "absolute",
    left: s(10),
    bottom: s(10),
    zIndex: 11,
  },
  title: {
    color: "#fff",
    fontSize: s(14),
    fontWeight: "600",
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  infoBx: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    fontSize: s(12),
    color: "#fff",
    marginStart: s(7),
  },
  liveBadge: {
    width: s(39),
    height: vs(22),
    position: "absolute",
    top: vs(7),
    end: s(7),
    borderRadius: s(90),
    zIndex: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E41111",
  },
  liveText: {
    color: "#fff",
    fontSize: s(12),
    fontWeight: "600",
  },
});
