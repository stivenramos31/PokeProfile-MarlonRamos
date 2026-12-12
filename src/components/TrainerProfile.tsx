import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import { COLORS, SHADOWS } from "../constants/theme";

interface TrainerProfileProps {
  name: string;
  location: string;
  avatar: ImageSourcePropType;
}

export function TrainerProfile({
  name,
  location,
  avatar,
}: TrainerProfileProps) {
  return (
    <View style={styles.container}>
      <View style={styles.avatarWrapper}>
        <Image source={avatar} style={styles.avatar} />
      </View>
      <Text style={styles.trainerName}>{name}</Text>
      <Text style={styles.trainerLocation}>{location}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarWrapper: {
    width: 132,
    height: 132,
    borderRadius: 66,
    padding: 4,
    backgroundColor: COLORS.surface,
    marginBottom: 16,
    ...SHADOWS.avatar,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 62,
    backgroundColor: COLORS.avatarBg,
  },
  trainerName: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  trainerLocation: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
});