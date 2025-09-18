import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Link } from "expo-router";
import { ImageBackground, Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLanding() {
  const colorScheme = useColorScheme();
  const color = Colors[colorScheme ?? "light"].tint;
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "flex-start",
      padding: 24,
      gap: 8,
    },
    title: { fontSize: 40, fontWeight: "600", marginBottom: 32 },
    buttons: { width: "100%", gap: 40 },
    btn: {
      backgroundColor: color,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
      height: 60,
      justifyContent: "center",
    },
    btnText: { color: "white", fontWeight: "700", fontSize: 18 },
    headerImage: {
      width: "100%",
      height: 500,
    },
    emoji: { fontSize: 62, textAlign: "center" },
  });
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["left", "right"]}>
      <ImageBackground
        source={require("@/assets/images/savorly-bg.jpg")}
        style={styles.headerImage}
        resizeMode="cover"
      ></ImageBackground>
      <ThemedView style={styles.container}>
        <ThemedView>
          <Text style={styles.emoji}>🍽️</Text>
          <Text style={styles.title}>Savorly</Text>
        </ThemedView>
        <ThemedView style={styles.buttons}>
          <Link href="/(auth)/login" asChild>
            <Pressable style={styles.btn}>
              <Text style={styles.btnText}>Sign In</Text>
            </Pressable>
          </Link>
          <Link href="/(auth)/register" asChild>
            <Pressable style={styles.btn}>
              <Text style={styles.btnText}>Register</Text>
            </Pressable>
          </Link>
        </ThemedView>
      </ThemedView>
    </SafeAreaView>
  );
}
