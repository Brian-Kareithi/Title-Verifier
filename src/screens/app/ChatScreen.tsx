import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet, ActivityIndicator } from "react-native";
import { getSuggestion, seedFirestoreIfEmpty } from "../../services/db";
import { Suggestion } from "../../types";

const API_KEY = "AIzaSyACDZRfXzcB4nifP0o5_CMzvE3JrZCAZq8";

type Message = { from: "user" | "bot"; text: string };

const fallback = (title: string) =>
  `"${title}" has potential!\n\nEnhancements:\n- User authentication\n- Responsive design\n- Analytics dashboard\n\nTech: MERN stack, Firebase`;

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: "Enter a project title and I'll help refine it." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { seedFirestoreIfEmpty(); }, []);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const q = input;
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: q }]);
    setLoading(true);

    const suggestion: Suggestion | null = await getSuggestion(q);

    if (suggestion) {
      const text = [
        `**${suggestion.title}**`,
        `\nStrengths: ${suggestion.strengths}`,
        `Weaknesses: ${suggestion.weaknesses}`,
        `Suggestions: ${suggestion.suggestions}`,
        `Tech: ${suggestion.tech}`,
      ].join("\n");
      setMessages((prev) => [...prev, { from: "bot", text }]);
      setLoading(false);
      return;
    }

    // Try Gemini API
    try {
      const mod = (await import("@google/generative-ai")).GoogleGenerativeAI;
      const genAI = new mod(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
      const result = await model.generateContent(`As a CS project advisor, analyze "${q}". Provide: strengths, weaknesses, 3 suggestions. Keep short.`);
      const text = (await result.response).text();
      if (text) { setMessages((prev) => [...prev, { from: "bot", text }]); setLoading(false); return; }
    } catch {}

    setMessages((prev) => [...prev, { from: "bot", text: fallback(q) }]);
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Text style={styles.header}>Project Advisor</Text>
      <View style={styles.chatBox}>
        <FlatList
          data={messages}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.from === "user" ? styles.userBubble : styles.botBubble]}>
              <Text style={[styles.msg, item.from === "bot" && styles.botMsg]}>{item.text}</Text>
            </View>
          )}
          contentContainerStyle={{ padding: 12 }}
        />
        {loading && (
          <View style={styles.loadingRow}>
            <ActivityIndicator size="small" color="#0C2340" />
            <Text style={styles.loadingText}>Analyzing...</Text>
          </View>
        )}
      </View>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Enter project title..."
          placeholderTextColor="#999"
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage} disabled={loading}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA" },
  header: { fontSize: 22, fontWeight: "bold", color: "#0C2340", textAlign: "center", paddingTop: 60, paddingBottom: 12 },
  chatBox: { flex: 1, marginHorizontal: 12, backgroundColor: "#fff", borderRadius: 12, borderWidth: 1, borderColor: "#E0E0E0", overflow: "hidden" },
  bubble: { maxWidth: "85%", padding: 12, marginVertical: 4, borderRadius: 12 },
  userBubble: { backgroundColor: "#E8F0FE", alignSelf: "flex-end", borderBottomRightRadius: 4 },
  botBubble: { backgroundColor: "#F0F0F0", alignSelf: "flex-start", borderBottomLeftRadius: 4 },
  msg: { fontSize: 15, color: "#333" },
  botMsg: { lineHeight: 20 },
  loadingRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", padding: 8 },
  loadingText: { marginLeft: 8, color: "#666", fontSize: 13 },
  inputRow: { flexDirection: "row", padding: 12, borderTopWidth: 1, borderTopColor: "#E0E0E0", backgroundColor: "#fff" },
  input: { flex: 1, backgroundColor: "#F5F5F5", borderRadius: 20, paddingHorizontal: 16, fontSize: 15, height: 44 },
  sendBtn: { marginLeft: 8, backgroundColor: "#0C2340", borderRadius: 20, paddingHorizontal: 20, justifyContent: "center" },
  sendText: { color: "#fff", fontWeight: "bold" },
});
