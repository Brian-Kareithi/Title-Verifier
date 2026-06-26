import { View, TextInput, StyleSheet } from "react-native";
import { useTheme } from "../contexts/ThemeContext";

interface Props {
  placeholder: string;
  value: string;
  onChangeText: (t: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences" | "words";
  onSubmitEditing?: () => void;
  icon?: React.ReactNode;
}

export default function Input({ placeholder, value, onChangeText, secureTextEntry, keyboardType, autoCapitalize, onSubmitEditing, icon }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
      {icon}
      <TextInput
        style={[styles.input, { color: colors.text }, icon ? { marginLeft: 12 } : null]}
        placeholder={placeholder}
        placeholderTextColor={colors.subtext}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        onSubmitEditing={onSubmitEditing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
});
