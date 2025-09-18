import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, useColorScheme } from "react-native";
import { ThemedView } from "../ThemedView";
import { IconSymbol } from "./IconSymbol";

export default function CustomBackButton() {
  const colorScheme = useColorScheme();
  const color = Colors[colorScheme ?? "light"].tint;
  const styles = StyleSheet.create({
    backBtn: { outline: "none", backgroundColor: "transparent", padding: 10 },
    backText: { fontSize: 24, color: color },
    container: { flexDirection: "row", alignItems: "center", gap: 6 },
  });
  return (
    <Pressable onPress={() => router.back()} style={styles.backBtn}>
      <ThemedView style={styles.container}>
        <IconSymbol
          name="arrow.backward.circle"
          color={color}
        ></IconSymbol>
        <Text style={styles.backText}>Back</Text>
      </ThemedView>
    </Pressable>
  );
}
