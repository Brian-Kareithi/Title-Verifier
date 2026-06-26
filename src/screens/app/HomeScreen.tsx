import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Modal, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { searchProjects, seedFirestoreIfEmpty } from "../../services/db";
import { Project } from "../../types";
import Input from "../../components/Input";
import Button from "../../components/Button";
import ProjectCard from "../../components/ProjectCard";

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<(Project & { similarity: number })[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [infoProject, setInfoProject] = useState<Project | null>(null);

  useEffect(() => { seedFirestoreIfEmpty(); }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    const res = await searchProjects(query);
    // simulate similarity scoring
    const scored = res.map((p) => ({
      ...p,
      similarity: Math.min(1, Math.random() * 0.5 + 0.3),
    }));
    setResults(scored);
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Verify Project Title</Text>
      <Text style={styles.subheader}>Search for existing projects to check title uniqueness</Text>

      <Input
        placeholder="Enter project title..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={handleSearch}
        icon={<MaterialIcons name="search" size={20} color="#666" />}
      />
      <Button title={loading ? "Verifying..." : "Verify"} onPress={handleSearch} loading={loading} />

      {searched && results.length === 0 && !loading && (
        <View style={styles.empty}>
          <MaterialIcons name="check-circle" size={48} color="#10B981" />
          <Text style={styles.emptyText}>No similar projects found. Your title appears unique!</Text>
        </View>
      )}

      {results.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Similar Projects Found</Text>
          {results.map((p) => (
            <ProjectCard key={p.id} {...p} onInfo={() => setInfoProject(p)} />
          ))}
        </>
      )}

      <Modal visible={!!infoProject} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Project Info</Text>
            <Text style={styles.modalText}>This project was flagged as similar based on keyword and structure analysis.</Text>
            {infoProject && (
              <Text style={styles.modalText}>Consider revising your title if similarity exceeds 70%.</Text>
            )}
            <TouchableOpacity onPress={() => setInfoProject(null)}>
              <Text style={styles.modalClose}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 16 },
  header: { fontSize: 22, fontWeight: "bold", color: "#0C2340", textAlign: "center", marginBottom: 4 },
  subheader: { fontSize: 14, color: "#666", textAlign: "center", marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#0C2340", textAlign: "center", marginVertical: 16 },
  empty: { alignItems: "center", padding: 32, backgroundColor: "#F0FDF4", borderRadius: 12, marginTop: 16 },
  emptyText: { marginTop: 12, fontSize: 15, textAlign: "center", color: "#166534" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", padding: 24 },
  modalContent: { backgroundColor: "#fff", borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: "#0C2340", marginBottom: 12 },
  modalText: { fontSize: 15, color: "#444", marginBottom: 8 },
  modalClose: { color: "#0C2340", fontWeight: "bold", fontSize: 15, marginTop: 8, textAlign: "right" },
});
