import React, { useState } from "react";
import { View, Text, ScrollView, Alert, StyleSheet } from "react-native";
import { signInWithEmailAndPassword, signInAnonymously } from "firebase/auth";
import { auth } from "../../config/firebase";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Ionicons } from "@expo/vector-icons";
import Input from "../../components/Input";
import Button from "../../components/Button";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert("Error", "Please fill in all fields"); return; }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e: any) {
      Alert.alert("Error", e.code === "auth/user-not-found" ? "No account found with this email" : e.code === "auth/wrong-password" ? "Incorrect password" : e.code === "auth/too-many-requests" ? "Too many attempts. Try again later." : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async () => {
    try {
      await signInAnonymously(auth);
    } catch (e: any) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Title Verifier</Text>
        <Text style={styles.subtitle}>Sign in or continue as guest</Text>

        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          icon={<Ionicons name="mail" size={20} color="#0C2340" />}
        />
        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          icon={<Ionicons name="lock-closed" size={20} color="#0C2340" />}
        />

        <Button title="Sign In" onPress={handleLogin} loading={loading} style={{ marginBottom: 12 }} />

        <Button
          title="Continue as Guest"
          onPress={handleGuest}
          variant="secondary"
          icon={<Ionicons name="person-outline" size={20} color="#0C2340" />}
          style={{ marginBottom: 20 }}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Button title="Sign Up" onPress={() => navigation.navigate("Signup")} variant="secondary" style={{ paddingVertical: 8, paddingHorizontal: 16 }} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20, backgroundColor: "#F5F7FA" },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  title: { fontSize: 28, fontWeight: "bold", color: "#0C2340", textAlign: "center", marginBottom: 4 },
  subtitle: { fontSize: 15, color: "#666", textAlign: "center", marginBottom: 28 },
  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
  footerText: { color: "#666", fontSize: 14 },
});
