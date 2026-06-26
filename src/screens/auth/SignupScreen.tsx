import React, { useState } from "react";
import { View, Text, ScrollView, Alert, StyleSheet } from "react-native";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../config/firebase";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";
import Input from "../../components/Input";
import Button from "../../components/Button";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export default function SignupScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password || !repeat) { Alert.alert("Error", "Please fill in all fields"); return; }
    if (password !== repeat) { Alert.alert("Error", "Passwords do not match"); return; }
    if (password.length < 6) { Alert.alert("Error", "Password must be at least 6 characters"); return; }

    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(user, { displayName: name });
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        displayName: name,
        createdAt: serverTimestamp(),
      });
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setLoading(false);
    }
  };

  const s = makeStyles(colors);
  return (
    <ScrollView contentContainerStyle={s.container}>
      <View style={s.card}>
        <Text style={s.title}>Create Account</Text>

        <Input placeholder="Full Name" value={name} onChangeText={setName} autoCapitalize="words" icon={<Ionicons name="person" size={20} color={colors.primary} />} />
        <Input placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" icon={<Ionicons name="mail" size={20} color={colors.primary} />} />
        <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" icon={<Ionicons name="lock-closed" size={20} color={colors.primary} />} />
        <Input placeholder="Repeat password" value={repeat} onChangeText={setRepeat} secureTextEntry autoCapitalize="none" icon={<Ionicons name="lock-closed" size={20} color={colors.primary} />} />

        <Button title={loading ? "Creating..." : "Sign Up"} onPress={handleSignup} loading={loading} style={{ marginBottom: 20 }} />

        <View style={s.footer}>
          <Text style={s.footerText}>Already have an account? </Text>
          <Button title="Login" onPress={() => navigation.goBack()} variant="secondary" style={{ paddingVertical: 8, paddingHorizontal: 16 }} />
        </View>
      </View>
    </ScrollView>
  );
}

const makeStyles = (c: ReturnType<typeof useTheme>["colors"]) => StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20, backgroundColor: c.bg },
  card: { backgroundColor: c.card, borderRadius: 16, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  title: { fontSize: 28, fontWeight: "bold", color: c.text, textAlign: "center", marginBottom: 28 },
  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
  footerText: { color: c.subtext, fontSize: 14 },
});
