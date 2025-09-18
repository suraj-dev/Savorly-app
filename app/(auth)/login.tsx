import { ThemedView } from "@/components/ThemedView";
import CustomBackButton from "@/components/ui/CustomBackButton";
import { Colors } from "@/constants/Colors";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
} from "react-native";

export default function Login() {
  const { signIn } = useAuth();
  const colorScheme = useColorScheme();
  const color = Colors[colorScheme ?? "light"].tint;

  // form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // validation state
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [touchedEmail, setTouchedEmail] = useState(false);
  const [touchedPassword, setTouchedPassword] = useState(false);

  // helpers
  const isValidEmail = (v: string) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(v);
  const isValidPassword = (v: string) => v.length >= 8;

  const validateEmailField = (v: string) => {
    if (!v) return "Email is required";
    if (!isValidEmail(v)) return "Enter a valid email address";
    return null;
  };
  const validatePasswordField = (v: string) => {
    if (!v) return "Password is required";
    if (!isValidPassword(v)) return "Password must be at least 8 characters";
    return null;
  };

  const canSubmit = isValidEmail(email) && isValidPassword(password);

  const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 24 },
    title: { fontSize: 24, marginBottom: 16 },
    btn: {
      backgroundColor: color,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: "center",
      height: 60,
      justifyContent: "center",
      width: "60%",
    },
    btnText: { color: "white", fontWeight: "700", fontSize: 18 },
    btnDisabled: { opacity: 0.6 },
    formContainer: {
      flex: 1,
      justifyContent: "center",
      gap: 32,
      alignItems: "center",
    },
    input: {
      height: 60,
      width: "100%",
      borderRadius: 8,
      borderWidth: 1,
      paddingHorizontal: 12,
      borderColor: color,
      fontSize: 16,
    },
    inputInvalid: { borderColor: "#ff3b30" },
    errorText: {
      color: "#ff3b30",
      width: "100%",
      fontSize: 16,
    },
    inputContainer: { width: "80%", gap: 8, alignItems: "center" },
  });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.formContainer}>
          <Text style={styles.title}>Sign in</Text>

          {/* Email */}
          <ThemedView style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                touchedEmail && emailError ? styles.inputInvalid : null,
              ]}
              value={email}
              onChangeText={(v) => {
                setEmail(v);
                if (touchedEmail) setEmailError(validateEmailField(v));
              }}
              onBlur={() => {
                setTouchedEmail(true);
                setEmailError(validateEmailField(email));
              }}
              placeholder="Email"
              placeholderTextColor="#8d8989ff"
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              clearButtonMode="while-editing"
            />
            {touchedEmail && emailError ? (
              <Text style={styles.errorText}>{emailError}</Text>
            ) : null}
          </ThemedView>

          {/* Password */}
          <ThemedView style={styles.inputContainer}>
            <TextInput
              style={[
                styles.input,
                touchedPassword && passwordError ? styles.inputInvalid : null,
              ]}
              value={password}
              onChangeText={(v) => {
                setPassword(v);
                if (touchedPassword) setPasswordError(validatePasswordField(v));
              }}
              onBlur={() => {
                setTouchedPassword(true);
                setPasswordError(validatePasswordField(password));
              }}
              placeholder="Password"
              placeholderTextColor="#8d8989ff"
              secureTextEntry
              textContentType="password"
              clearButtonMode="while-editing"
            />
            {touchedPassword && passwordError ? (
              <Text style={styles.errorText}>{passwordError}</Text>
            ) : null}
          </ThemedView>

          {/* Submit */}
          <Pressable
            style={({ pressed }) => [
              styles.btn,
              !canSubmit && styles.btnDisabled,
              pressed && canSubmit ? { transform: [{ scale: 0.98 }] } : null,
            ]}
            disabled={!canSubmit}
            onPress={() => {
              // final guard on submit
              const eErr = validateEmailField(email);
              const pErr = validatePasswordField(password);
              setTouchedEmail(true);
              setTouchedPassword(true);
              setEmailError(eErr);
              setPasswordError(pErr);
              if (!eErr && !pErr) {
                // TODO: replace with real API call
                signIn({ emailId: email, password });
              }
            }}
          >
            <Text style={styles.btnText}>Sign In</Text>
          </Pressable>

          <CustomBackButton />
        </ThemedView>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}
