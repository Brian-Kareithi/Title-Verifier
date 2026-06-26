import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { getProjects, seedFirestoreIfEmpty } from "../../services/db";

export default function DashboardScreen() {
  const [total, setTotal] = useState(0);
  const [departments, setDepartments] = useState<Record<string, number>>({});

  useEffect(() => {
    seedFirestoreIfEmpty().then(async () => {
      const projects = await getProjects();
      setTotal(projects.length);
      const deps: Record<string, number> = {};
      projects.forEach((p: any) => { deps[p.department] = (deps[p.department] || 0) + 1; });
      setDepartments(deps);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.cardValue}>{total}</Text>
        <Text style={styles.cardLabel}>Total Projects</Text>
      </View>
      {Object.entries(departments).map(([dept, count]) => (
        <View key={dept} style={styles.row}>
          <Text style={styles.dept}>{dept}</Text>
          <Text style={styles.count}>{count}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA", padding: 16 },
  header: { fontSize: 22, fontWeight: "bold", color: "#0C2340", textAlign: "center", marginBottom: 24, paddingTop: 8 },
  card: { backgroundColor: "#0C2340", borderRadius: 16, padding: 24, alignItems: "center", marginBottom: 24 },
  cardValue: { fontSize: 48, fontWeight: "bold", color: "#fff" },
  cardLabel: { fontSize: 16, color: "rgba(255,255,255,0.7)", marginTop: 4 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, paddingHorizontal: 16, backgroundColor: "#fff", borderRadius: 8, marginBottom: 8 },
  dept: { fontSize: 15, color: "#333", fontWeight: "500" },
  count: { fontSize: 15, color: "#0C2340", fontWeight: "bold" },
});
