import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PokeProfileScreen } from "./src/screens/PokeProfileScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <PokeProfileScreen />
    </SafeAreaProvider>
  );
}