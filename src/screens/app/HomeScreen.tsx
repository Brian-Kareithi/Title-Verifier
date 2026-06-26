import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, Modal, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { getProjects } from "../../services/db";
import { checkSimilarity } from "../../services/xai";
import { useTheme } from "../../contexts/ThemeContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import ProjectCard from "../../components/ProjectCard";

export default function HomeScreen() {
  const { colors } = useTheme();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ id: string; title: string; student: string; year: number; department: string; similarity: number }[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [infoProject, setInfoProject] = useState<any>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);

    const projects = await getProjects();
    const existing = projects.map((p) => p.title);

    try {
      const matches = await checkSimilarity(query, existing);
      const scored = projects
        .filter((p) => matches.some((m: any) => m.title === p.title))
        .map((p) => ({
          ...p,
          similarity: matches.find((m: any) => m.title === p.title)?.similarity ?? 0,
        }))
        .sort((a, b) => b.similarity - a.similarity);
      setResults(scored);
    } catch {
      setResults([]);
    }
    setLoading(false);
  };

  const s = useMemo(() => makeStyles(colors), [colors]);

  return (
    <ScrollView style={s.container} contentContainerStyle={s.content}>
      <Text style={s.header}>Verify Project Title</Text>
      <Text style={s.subheader}>Search for existing projects to check title uniqueness</Text>

      <Input placeholder="Enter project title..." value={query} onChangeText={setQuery} onSubmitEditing={handleSearch} icon={<MaterialIcons name="search" size={20} color={colors.subtext} />} />
      <Button title={loading ? "Verifying..." : "Verify"} onPress={handleSearch} loading={loading} />

      {searched && results.length === 0 && !loading && (
        <View style={s.empty}>
          <MaterialIcons name="check-circle" size={48} color="#10B981" />
          <Text style={s.emptyText}>No similar projects found. Your title appears unique!</Text>
        </View>
      )}

      {results.length > 0 && (
        <>
          <Text style={s.sectionTitle}>Similar Projects Found</Text>
          {results.map((p) => (
            <ProjectCard key={p.id} {...p} onInfo={() => setInfoProject(p)} />
          ))}
        </>
      )}

      <Modal visible={!!infoProject} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modalContent}>
            <Text style={s.modalTitle}>Project Info</Text>
            <Text style={s.modalText}>This project was flagged as similar based on AI analysis.</Text>
            {infoProject && <Text style={s.modalText}>Consider revising your title if similarity exceeds 70%.</Text>}
            <TouchableOpacity onPress={() => setInfoProject(null)}>
              <Text style={s.modalClose}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const makeStyles = (c: ReturnType<typeof useTheme>["colors"]) => StyleSheet.create({
  container: { flex: 1, backgroundColor: c.bg },
  content: { padding: 16 },
  header: { fontSize: 22, fontWeight: "bold", color: c.text, textAlign: "center", marginBottom: 4 },
  subheader: { fontSize: 14, color: c.subtext, textAlign: "center", marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: c.text, textAlign: "center", marginVertical: 16 },
  empty: { alignItems: "center", padding: 32, backgroundColor: "#F0FDF4", borderRadius: 12, marginTop: 16 },
  emptyText: { marginTop: 12, fontSize: 15, textAlign: "center", color: "#166534" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", padding: 24 },
  modalContent: { backgroundColor: c.card, borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: c.text, marginBottom: 12 },
  modalText: { fontSize: 15, color: c.subtext, marginBottom: 8 },
  modalClose: { color: c.primary, fontWeight: "bold", fontSize: 15, marginTop: 8, textAlign: "right" },
});
