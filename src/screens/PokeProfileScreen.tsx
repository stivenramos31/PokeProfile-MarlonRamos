import React from "react";
import { Alert, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../constants/theme";
import { MY_TEAM, TRAINER_DATA, TRAINER_STATS } from "../data/trainerData";
import { Header } from "../components/Header";
import { TrainerProfile } from "../components/TrainerProfile";
import { StatCard } from "../components/StatCard";
import { PokemonCard } from "../components/PokemonCard";

export function PokeProfileScreen() {
  const handleLogout = () => {
    Alert.alert(
      "Cerrar Sesión",
      "Esta acción cerraría la sesión del entrenador y redirigiría a la pantalla de inicio.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Aceptar",
          style: "destructive",
          onPress: () =>
            Alert.alert("Sesión cerrada", "Hasta pronto, Trainer Ash."),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <Header avatar={TRAINER_DATA.avatar} onLogout={handleLogout} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TrainerProfile
          name={TRAINER_DATA.name}
          location={TRAINER_DATA.location}
          avatar={TRAINER_DATA.avatar}
        />

        <View style={styles.statsRow}>
          {TRAINER_STATS.map((stat) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              valueColor={stat.color}
            />
          ))}
        </View>

        <View style={styles.teamSection}>
          <Text style={styles.sectionTitle}>My Team</Text>
          {MY_TEAM.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 36,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 28,
  },
  teamSection: {
    width: "100%",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 14,
    textAlign: "left",
  },
});