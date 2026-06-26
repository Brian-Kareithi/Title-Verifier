import React, { useState } from "react";
import { View, Text, ScrollView, Modal, StyleSheet } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import Button from "../../components/Button";

export default function ProfileScreen() {
  const user = auth.currentUser;
  const [helpVisible, setHelpVisible] = useState(false);

  const handleSignOut = async () => {
    try { await signOut(auth); } catch {}
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.avatar}>
        <Ionicons name="person-circle" size={80} color="#0C2340" />
      </View>
      <Text style={styles.name}>{user?.isAnonymous ? "Guest User" : user?.email?.split("@")[0] || "User"}</Text>
      <Text style={styles.email}>{user?.isAnonymous ? "Signed in as guest" : user?.email}</Text>

      <View style={{ marginTop: 24 }}>
        {[
          { icon: "help-outline" as const, label: "Help & Support", desc: "Get help or send feedback", onPress: () => setHelpVisible(true) },
          { icon: "information-circle-outline" as const, label: "Terms of Service", desc: "View terms and conditions" },
          { icon: "shield-outline" as const, label: "Privacy Policy", desc: "How we handle your data" },
        ].map((item, i) => (
          <TouchableItem key={i} {...item} />
        ))}
      </View>

      <Button title="Sign Out" onPress={handleSignOut} variant="danger" style={{ marginTop: 32 }} />

      <Modal visible={helpVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Help Center</Text>
            <Text style={styles.modalText}>Use the Home tab to search existing project titles and check for similarity. Use Chat for AI-powered project advice.</Text>
            <Button title="Close" onPress={() => setHelpVisible(false)} variant="secondary" style={{ marginTop: 12 }} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

function TouchableItem({ icon, label, desc, onPress }: { icon: "help-outline" | "information-circle-outline" | "shield-outline"; label: string; desc: string; onPress?: () => void }) {
  return (
    <Button title={label} onPress={onPress || (() => {})} variant="secondary" icon={<Ionicons name={icon} size={22} color="#0C2340" />} style={{ marginBottom: 8, justifyContent: "flex-start", paddingVertical: 14 }} />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingTop: 40, backgroundColor: "#F5F7FA", flexGrow: 1 },
  avatar: { alignItems: "center", marginBottom: 12 },
  name: { fontSize: 20, fontWeight: "bold", color: "#0C2340", textAlign: "center" },
  email: { fontSize: 14, color: "#666", textAlign: "center", marginBottom: 8 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", padding: 24 },
  modalContent: { backgroundColor: "#fff", borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: "#0C2340", marginBottom: 12 },
  modalText: { fontSize: 15, color: "#444", lineHeight: 22 },
});
