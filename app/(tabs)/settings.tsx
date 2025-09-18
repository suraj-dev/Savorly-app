import { Pressable, StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { IconSymbol } from "@/components/ui/IconSymbol";
import InlineDropdown from "@/components/ui/InlineDropdown";
import { useAuth } from "@/hooks/useAuth";
import { ThemePreference, useThemePreference } from "@/hooks/useColorScheme";
import { Text } from "react-native";

export default function SettingsScreen() {
  const styles = StyleSheet.create({
    headerImage: {
      color: "#808080",
      bottom: -90,
      left: -35,
      position: "absolute",
    },
    titleContainer: {
      flexDirection: "row",
      gap: 8,
    },
    btnText: { color: "white", fontWeight: "500", fontSize: 18 },
    signoutBtn: {
      backgroundColor: "#d1453dff",
      height: 60,
      borderRadius: 16,
      alignItems: "center",
      width: "60%",
      marginLeft: "auto",
      marginRight: "auto",
      justifyContent: "center",
    },
    footer: {
      flex: 1,
      flexDirection: "column",
      justifyContent: "flex-end",
    },
  });
  const themeOptions = [
    { label: "Light", value: "light" },
    { label: "Dark", value: "dark" },
    { label: "System", value: "system" },
  ];
  const { preference, setPreference } = useThemePreference();
  const handleSelectTheme = (option: { label: string; value: string }) => {
    setPreference(option.value as ThemePreference);
  };
  const { signOut } = useAuth();
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="gearshape"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Settings</ThemedText>
      </ThemedView>
      <InlineDropdown
        label="Theme"
        options={themeOptions}
        onSelectOption={handleSelectTheme}
        selectedOption={
          themeOptions.find((option) => option.value === preference) || null
        }
      />
      <ThemedView style={styles.footer}>
        <Pressable style={styles.signoutBtn} onPress={() => signOut()}>
          <Text style={styles.btnText}>Sign out</Text>
        </Pressable>
      </ThemedView>
    </ParallaxScrollView>
  );
}
