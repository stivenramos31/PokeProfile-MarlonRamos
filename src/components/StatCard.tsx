import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, SHADOWS } from "../constants/theme";

interface StatCardProps {
  label: string;
  value: number;
  valueColor: string;
}

export function StatCard({ label, value, valueColor }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.statCardBg,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.soft,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textMuted,
    textAlign: "center",
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  value: {
    fontSize: 26,
    fontWeight: "800",
  },
});