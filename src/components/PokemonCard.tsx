import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS, SHADOWS } from "../constants/theme";
import { PokemonInfo } from "../data/trainerData";
import { ProgressBar } from "./ProgressBar";

interface PokemonCardProps {
  pokemon: PokemonInfo;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: pokemon.imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.name}>{pokemon.name}</Text>

      <View style={styles.typeBadge}>
        <Text style={styles.typeBadgeText}>{pokemon.type}</Text>
      </View>

      <View style={styles.barsWrapper}>
        <ProgressBar
          label="HP"
          valueText={pokemon.hpText}
          progress={pokemon.hpProgress}
          barColor={COLORS.primaryRed}
        />
        <ProgressBar
          label="EXP"
          valueText={pokemon.expText}
          progress={pokemon.expProgress}
          barColor={COLORS.expBlue}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderTopWidth: 5,
    borderTopColor: COLORS.accentYellow,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
    alignItems: "center",
    ...SHADOWS.soft,
  },
  imageWrapper: {
    width: 145,
    height: 145,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  typeBadge: {
    backgroundColor: COLORS.accentYellow,
    paddingHorizontal: 18,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 20,
  },
  typeBadgeText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.badgeText,
  },
  barsWrapper: {
    width: "100%",
    gap: 14,
  },
});