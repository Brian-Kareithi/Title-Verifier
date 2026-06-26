import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, Modal, Switch, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useTheme, ThemeColors } from "../../contexts/ThemeContext";
import Button from "../../components/Button";

export default function ProfileScreen() {
  const { colors, theme, toggleTheme } = useTheme();
  const user = auth.currentUser;
  const [helpVisible, setHelpVisible] = useState(false);

  const handleSignOut = async () => {
    try { await signOut(auth); } catch {}
  };

  const s = useMemo(() => makeStyles(colors), [colors]);

  return (
    <ScrollView contentContainerStyle={s.container}>
      <View style={s.avatar}>
        <Ionicons name="person-circle" size={80} color={colors.primary} />
      </View>
      <Text style={s.name}>{user?.displayName || (user?.isAnonymous ? "Guest User" : "User")}</Text>
      <Text style={s.email}>{user?.isAnonymous ? "Signed in as guest" : user?.email}</Text>

      <View style={{ marginTop: 24 }}>
        <View style={s.toggleRow}>
          <View>
            <Text style={s.toggleLabel}>Dark Mode</Text>
            <Text style={s.toggleDesc}>Toggle light and dark theme</Text>
          </View>
          <Switch
            value={theme === "dark"}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#fff"
          />
        </View>

        <Button title="Help & Support" onPress={() => setHelpVisible(true)} variant="secondary" icon={<Ionicons name="help-outline" size={22} color={colors.primary} />} style={{ marginBottom: 8, justifyContent: "flex-start", paddingVertical: 14 }} />
        <Button title="Terms of Service" onPress={() => setHelpVisible(true)} variant="secondary" icon={<Ionicons name="information-circle-outline" size={22} color={colors.primary} />} style={{ marginBottom: 8, justifyContent: "flex-start", paddingVertical: 14 }} />
        <Button title="Privacy Policy" onPress={() => setHelpVisible(true)} variant="secondary" icon={<Ionicons name="shield-outline" size={22} color={colors.primary} />} style={{ marginBottom: 8, justifyContent: "flex-start", paddingVertical: 14 }} />
      </View>

      <Button title="Sign Out" onPress={handleSignOut} variant="danger" style={{ marginTop: 32 }} />

      <Modal visible={helpVisible} transparent animationType="slide">
        <View style={s.modalOverlay}>
          <View style={s.modalContent}>
            <Text style={s.modalTitle}>Help & Info</Text>
            <Text style={s.modalText}>Use the Home tab to search existing project titles and check for similarity. Use Chat for AI-powered project advice. Toggle dark mode in your profile settings.</Text>
            <Button title="Close" onPress={() => setHelpVisible(false)} variant="secondary" style={{ marginTop: 12 }} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const makeStyles = (c: ThemeColors) => StyleSheet.create({
  container: { padding: 16, paddingTop: 40, backgroundColor: c.bg, flexGrow: 1 },
  avatar: { alignItems: "center", marginBottom: 12 },
  name: { fontSize: 20, fontWeight: "bold", color: c.text, textAlign: "center" },
  email: { fontSize: 14, color: c.subtext, textAlign: "center", marginBottom: 8 },
  toggleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, backgroundColor: c.card, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: c.border },
  toggleLabel: { fontSize: 16, fontWeight: "600", color: c.text },
  toggleDesc: { fontSize: 13, color: c.subtext, marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", padding: 24 },
  modalContent: { backgroundColor: c.card, borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: c.text, marginBottom: 12 },
  modalText: { fontSize: 15, color: c.subtext, lineHeight: 22 },
});
