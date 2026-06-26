import React, { useState, useEffect, useMemo, useRef } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { getSuggestion, seedFirestoreIfEmpty } from "../../services/db";
import { useTheme } from "../../contexts/ThemeContext";
import { SUGGESTIONS } from "../../constants/seed";

type Message = { from: "user" | "bot"; text: string };

const suggest = (title: string) => {
  const match = SUGGESTIONS.find((s) => s.title.toLowerCase() === title.trim().toLowerCase());
  if (match) {
    return `**${match.title}**\n\nStrengths: ${match.strengths}\nWeaknesses: ${match.weaknesses}\nSuggestions: ${match.suggestions}\nTech: ${match.tech}`;
  }
  return null;
};

const fallback = (title: string) =>
  `"${title}" has potential!\n\nEnhancements:\n- User authentication\n- Responsive design\n- Analytics dashboard\n\nTech: MERN stack, Firebase`;

export default function ChatScreen() {
  const { colors } = useTheme();
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: "Enter a project title and I'll help refine it." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const seeded = useRef(false);

  useEffect(() => {
    if (!seeded.current) { seeded.current = true; seedFirestoreIfEmpty(); }
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const q = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: q }]);
    setLoading(true);

    const local = suggest(q);
    if (local) {
      setMessages((prev) => [...prev, { from: "bot", text: local }]);
      setLoading(false);
      return;
    }

    const fromDb = await getSuggestion(q);
    if (fromDb) {
      const text = [
        `**${fromDb.title}**`,
        `\nStrengths: ${fromDb.strengths}`,
        `Weaknesses: ${fromDb.weaknesses}`,
        `Suggestions: ${fromDb.suggestions}`,
        `Tech: ${fromDb.tech}`,
      ].join("\n");
      setMessages((prev) => [...prev, { from: "bot", text }]);
      setLoading(false);
      return;
    }

    setMessages((prev) => [...prev, { from: "bot", text: fallback(q) }]);
    setLoading(false);
  };

  const s = useMemo(() => makeStyles(colors), [colors]);

  return (
    <KeyboardAvoidingView style={s.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Text style={s.header}>Project Advisor</Text>
      <View style={s.chatBox}>
        <FlatList
          data={messages}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <View style={[s.bubble, item.from === "user" ? s.userBubble : s.botBubble]}>
              <Text style={[s.msg, item.from === "bot" && s.botMsg]}>{item.text}</Text>
            </View>
          )}
          contentContainerStyle={{ padding: 12 }}
        />
        {loading && (
          <View style={s.loadingRow}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={s.loadingText}>Analyzing...</Text>
          </View>
        )}
      </View>
      <View style={s.inputRow}>
        <TextInput
          style={s.input}
          value={input}
          onChangeText={setInput}
          placeholder="Enter project title..."
          placeholderTextColor={colors.subtext}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity style={s.sendBtn} onPress={sendMessage} disabled={loading}>
          <Text style={s.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const makeStyles = (c: ReturnType<typeof useTheme>["colors"]) => StyleSheet.create({
  container: { flex: 1, backgroundColor: c.bg },
  header: { fontSize: 22, fontWeight: "bold", color: c.text, textAlign: "center", paddingTop: 60, paddingBottom: 12 },
  chatBox: { flex: 1, marginHorizontal: 12, backgroundColor: c.card, borderRadius: 12, borderWidth: 1, borderColor: c.border, overflow: "hidden" },
  bubble: { maxWidth: "85%", padding: 12, marginVertical: 4, borderRadius: 12 },
  userBubble: { backgroundColor: "#E8F0FE", alignSelf: "flex-end", borderBottomRightRadius: 4 },
  botBubble: { backgroundColor: "#F0F0F0", alignSelf: "flex-start", borderBottomLeftRadius: 4 },
  msg: { fontSize: 15, color: c.text },
  botMsg: { lineHeight: 20 },
  loadingRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", padding: 8 },
  loadingText: { marginLeft: 8, color: c.subtext, fontSize: 13 },
  inputRow: { flexDirection: "row", padding: 12, borderTopWidth: 1, borderTopColor: c.border, backgroundColor: c.card },
  input: { flex: 1, backgroundColor: c.inputBg, borderRadius: 20, paddingHorizontal: 16, fontSize: 15, height: 44, color: c.text },
  sendBtn: { marginLeft: 8, backgroundColor: c.primary, borderRadius: 20, paddingHorizontal: 20, justifyContent: "center" },
  sendText: { color: "#fff", fontWeight: "bold" },
});
