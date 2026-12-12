import React from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

interface HeaderProps {
  avatar: ImageSourcePropType;
  onLogout: () => void;
}

export function Header({ avatar, onLogout }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View style={styles.logoBadge}>
          <MaterialCommunityIcons name="pokeball" size={18} color="#FFFFFF" />
        </View>
        <Text style={styles.headerTitle}>PokéProfile</Text>
      </View>

      <View style={styles.headerRight}>
        <TouchableOpacity
          onPress={onLogout}
          activeOpacity={0.7}
          style={styles.logoutButton}
        >
          <MaterialIcons name="logout" size={18} color={COLORS.primaryRed} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Image source={avatar} style={styles.headerAvatar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoBadge: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: COLORS.primaryRed,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.primaryRed,
    letterSpacing: -0.3,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primaryRed,
  },
  headerAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.statCardBg,
  },
});