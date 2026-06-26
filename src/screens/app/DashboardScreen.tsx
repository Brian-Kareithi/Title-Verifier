import React, { useState, useEffect, useMemo } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { getProjects, seedFirestoreIfEmpty } from "../../services/db";
import { useTheme } from "../../contexts/ThemeContext";

export default function DashboardScreen() {
  const { colors } = useTheme();
  const [total, setTotal] = useState(0);
  const [departments, setDepartments] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedFirestoreIfEmpty().then(async () => {
      const projects = await getProjects();
      setTotal(projects.length);
      const deps: Record<string, number> = {};
      projects.forEach((p: any) => { deps[p.department] = (deps[p.department] || 0) + 1; });
      setDepartments(deps);
      setLoading(false);
    });
  }, []);

  const s = useMemo(() => makeStyles(colors), [colors]);

  return (
    <View style={s.container}>
      <Text style={s.header}>Dashboard</Text>
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <>
          <View style={s.card}>
            <Text style={s.cardValue}>{total}</Text>
            <Text style={s.cardLabel}>Total Projects</Text>
          </View>
          {Object.entries(departments).map(([dept, count]) => (
            <View key={dept} style={s.row}>
              <Text style={s.dept}>{dept}</Text>
              <Text style={s.count}>{count}</Text>
            </View>
          ))}
        </>
      )}
    </View>
  );
}

const makeStyles = (c: ReturnType<typeof useTheme>["colors"]) => StyleSheet.create({
  container: { flex: 1, backgroundColor: c.bg, padding: 16 },
  header: { fontSize: 22, fontWeight: "bold", color: c.text, textAlign: "center", marginBottom: 24, paddingTop: 8 },
  card: { backgroundColor: c.primary, borderRadius: 16, padding: 24, alignItems: "center", marginBottom: 24 },
  cardValue: { fontSize: 48, fontWeight: "bold", color: "#fff" },
  cardLabel: { fontSize: 16, color: "rgba(255,255,255,0.7)", marginTop: 4 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, paddingHorizontal: 16, backgroundColor: c.card, borderRadius: 8, marginBottom: 8 },
  dept: { fontSize: 15, color: c.text, fontWeight: "500" },
  count: { fontSize: 15, color: c.primary, fontWeight: "bold" },
});
