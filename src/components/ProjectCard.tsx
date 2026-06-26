import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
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
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        {onInfo && (
          <TouchableOpacity onPress={onInfo}>
            <MaterialIcons name="info-outline" size={20} color="#0C2340" />
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.meta}>{department} &bull; {year} &bull; {student}</Text>
      <SimilarityBar value={similarity} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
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
    color: "#333",
    flex: 1,
    marginRight: 8,
  },
  meta: {
    fontSize: 14,
    color: "#666",
    marginVertical: 8,
  },
});
