import React, { useState } from "react";
import { View, Text, ScrollView, Alert, StyleSheet } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../config/firebase";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Ionicons } from "@expo/vector-icons";
import Input from "../../components/Input";
import Button from "../../components/Button";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export default function SignupScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password || !repeat) { Alert.alert("Error", "Please fill in all fields"); return; }
    if (password !== repeat) { Alert.alert("Error", "Passwords do not match"); return; }
    if (password.length < 6) { Alert.alert("Error", "Password must be at least 6 characters"); return; }

    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", user.uid), { email: user.email, createdAt: serverTimestamp() });
      Alert.alert("Success", "Account created!");
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>

        <Input placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon={<Ionicons name="mail" size={20} color="#0C2340" />} />
        <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" icon={<Ionicons name="lock-closed" size={20} color="#0C2340" />} />
        <Input placeholder="Repeat password" value={repeat} onChangeText={setRepeat} secureTextEntry autoCapitalize="none" icon={<Ionicons name="lock-closed" size={20} color="#0C2340" />} />

        <Button title={loading ? "Creating..." : "Sign Up"} onPress={handleSignup} loading={loading} style={{ marginBottom: 20 }} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <Button title="Login" onPress={() => navigation.goBack()} variant="secondary" style={{ paddingVertical: 8, paddingHorizontal: 16 }} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20, backgroundColor: "#F5F7FA" },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  title: { fontSize: 28, fontWeight: "bold", color: "#0C2340", textAlign: "center", marginBottom: 28 },
  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
  footerText: { color: "#666", fontSize: 14 },
});
