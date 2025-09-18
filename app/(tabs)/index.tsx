import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import * as ImagePicker from 'expo-image-picker';
import { useState } from "react";
import { ImageBackground, Pressable, StyleSheet, Text } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const color = Colors[colorScheme ?? "light"].tint;
  const styles = StyleSheet.create({
    safeAreaContainer: { flex: 1, backgroundColor: "white" },
    headerImage: {
      width: "100%",
      height: 400,
    },
    scanContainer: {
      flex: 1,
      alignItems: "center",
      marginTop: 40,
    },
    btn: {
      backgroundColor: color,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
      height: 60,
      justifyContent: "center",
      width: "60%",
    },
    btnText: { color: "white", fontWeight: "700", fontSize: 24 },
    btnRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: 'transparent',
    },
    btnIcon: { marginLeft: 8 },
  });
  const [img, setImg] = useState<string | null>(null);
  const captureImage = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") return;

    const r = await ImagePicker.launchCameraAsync({
      quality: 0.7, // reduce size
      exif: false,
      allowsEditing: false,
    });
    if (!r.canceled) setImg(r.assets[0].uri);
  };
  return (
    <SafeAreaView style={styles.safeAreaContainer} edges={["left", "right"]}>
      <ImageBackground
        source={require("@/assets/images/savorly-book.jpg")}
        style={styles.headerImage}
        resizeMode="cover"
      ></ImageBackground>
      <ThemedView style={styles.scanContainer}>
        <Pressable style={styles.btn} onPress={captureImage}>
          <ThemedView style={styles.btnRow}>
            <Text style={styles.btnText}>Scan</Text>
            <IconSymbol
              size={32}
              name="camera.viewfinder"
              color={"white"}
              style={styles.btnIcon}
            />
          </ThemedView>
        </Pressable>
      </ThemedView>
    </SafeAreaView>
  );
}
