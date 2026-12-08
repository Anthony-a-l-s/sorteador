import { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Botao } from "@/components/botao";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { MaxContentWidth, Spacing } from "@/constants/theme";

// Troque pelos nomes que quiser sortear
const NOMES = ["Ana", "Bruno", "Carla", "Diego", "Elisa"];

export default function SortearNomes() {
  const [nome, setNome] = useState("");

  function sortear() {
    setNome(NOMES[Math.floor(Math.random() * NOMES.length)]);
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={["bottom", "left", "right"]}>
        <ThemedText type="subtitle">{nome || "Faça um sorteio"}</ThemedText>
        <Botao titulo="Sortear nome" onPress={sortear} />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.three,
    padding: Spacing.four,
    maxWidth: MaxContentWidth,
  },
});
