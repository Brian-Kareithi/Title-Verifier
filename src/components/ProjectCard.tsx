import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";
import SimilarityBar from "./SimilarityBar";

interface Props {
  title: string;
  student: string;
  year: number;
  department: string;
  similarity: number;
  onInfo?: () => void;
}

export default function ProjectCard({ title, student, year, department, similarity, onInfo }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.card, shadowColor: "#000" }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{title}</Text>
        {onInfo && (
          <TouchableOpacity onPress={onInfo}>
            <MaterialIcons name="info-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
        )}
      </View>
      <Text style={[styles.meta, { color: colors.subtext }]}>{department} &bull; {year} &bull; {student}</Text>
      <SimilarityBar value={similarity} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
  },
  meta: {
    fontSize: 14,
    marginVertical: 8,
  },
});
