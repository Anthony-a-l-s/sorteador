import { Pressable, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";

type Props = {
  titulo: string;
  onPress: () => void;
};

export function Botao({ titulo, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <ThemedText style={styles.text}>{titulo}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: "stretch",
    alignItems: "center",
    padding: Spacing.three,
    borderRadius: Spacing.three,
    backgroundColor: "#208AEF",
  },
  pressed: { opacity: 0.7 },
  text: { color: "#FFFFFF" },
});
