import { useAuth } from "@/hooks/useAuth";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Register() {
  const { signIn } = useAuth();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      {/* your inputs here */}
      <Button
        title="Create Account (demo)"
        onPress={() => signIn({ id: "2", email: "new@savor.ly" })}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  title: { fontSize: 24, marginBottom: 16 },
});
