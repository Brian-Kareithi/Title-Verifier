import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../contexts/ThemeContext";

export default function SimilarityBar({ value }: { value: number }) {
  const { colors } = useTheme();
  const pct = Math.round(value * 100);
  const color = value > 0.7 ? "#DC2626" : value > 0.4 ? "#F59E0B" : "#10B981";

  return (
    <View style={styles.row}>
      <View style={[styles.track, { backgroundColor: colors.border }]}>
        <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.label, { color: colors.subtext }]}>{pct}% similar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  track: { flex: 1, height: 8, borderRadius: 4, overflow: "hidden", marginRight: 12 },
  fill: { height: "100%", borderRadius: 4 },
  label: { fontSize: 14, fontWeight: "600", minWidth: 70 },
});
