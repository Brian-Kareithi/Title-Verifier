import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle } from "react-native";

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  icon?: React.ReactNode;
  style?: ViewStyle;
}

const COLORS = {
  primary: { bg: "#0C2340", text: "#fff" },
  secondary: { bg: "#fff", text: "#0C2340" },
  danger: { bg: "#DC2626", text: "#fff" },
};

export default function Button({ title, onPress, loading, disabled, variant = "primary", icon, style }: Props) {
  const c = COLORS[variant];
  return (
    <TouchableOpacity
      style={[styles.base, { backgroundColor: c.bg, borderWidth: variant === "secondary" ? 1 : 0, borderColor: "#0C2340" }, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={c.text} />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { color: c.text, marginLeft: icon ? 8 : 0 }]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
  disabled: {
    opacity: 0.6,
  },
});
