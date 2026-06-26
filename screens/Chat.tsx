import { GoogleGenerativeAI } from '@google/generative-ai';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const GOOGLE_API_KEY = 'AIzaSyACDZRfXzcB4nifP0o5_CMzvE3JrZCAZq8';

const projectDatabase = [
  {
    title: 'AI Chatbot for Education',
    summary: `🤖 **AI Chatbot for Education**\n\n• **Strengths**: Personalized learning, scalable support\n• **Weaknesses**: Requires quality training data\n• **Suggestions**:\n  - Improve NLP with contextual learning\n  - Add voice input\n  - Track learning progress\n\n**Tech**: Python, TensorFlow, React Native`
  },
  {
    title: 'Blockchain Voting System',
    summary: `🔒 **Blockchain Voting System**\n\n• **Strengths**: Transparency, tamper-proof\n• **Weaknesses**: Technical complexity\n• **Suggestions**:\n  - Mobile voter verification\n  - Real-time results\n  - Auditable voting logs\n\n**Tech**: Solidity, Ethereum, Web3.js`
  },
  {
    title: 'Campus Navigation App',
    summary: `🗺️ **Campus Navigation App**\n\n• **Strengths**: Real-world utility, location-based services\n• **Weaknesses**: Indoor mapping complexity\n• **Suggestions**:\n  - Add AR directions\n  - Link to campus events\n  - Include offline support\n\n**Tech**: React Native, ARKit, Google Maps API`
  },
  {
    title: 'Disease Prediction System',
    summary: `🧬 **Disease Prediction System**\n\n• **Strengths**: Early diagnosis potential\n• **Weaknesses**: Needs validated datasets\n• **Suggestions**:\n  - Risk scoring UI\n  - Expand symptom database\n  - Add chatbot triage\n\n**Tech**: Python, Scikit-learn, Flask`
  },
  {
    title: 'E-Commerce Platform',
    summary: `🛒 **E-Commerce Platform**\n\n• **Strengths**: Real-world application, scalable\n• **Weaknesses**: Security, load handling\n• **Suggestions**:\n  - Add recommendation engine\n  - Use JWT for auth\n  - Admin sales dashboard\n\n**Tech**: React, Node.js, MongoDB`
  },
  {
    title: 'Fitness Tracker',
    summary: `💪 **Fitness Tracker**\n\n• **Strengths**: Engaging daily use\n• **Weaknesses**: Data accuracy\n• **Suggestions**:\n  - Wearable integration\n  - Daily goals tracking\n  - Nutrition database sync\n\n**Tech**: Flutter, Firebase, HealthKit API`
  },
  {
    title: 'Garden Management System',
    summary: `🌱 **Garden Management System**\n\n• **Strengths**: IoT-based automation\n• **Weaknesses**: Hardware maintenance\n• **Suggestions**:\n  - Real-time moisture alerts\n  - Weather API integration\n  - Scheduled watering\n\n**Tech**: Arduino, Raspberry Pi, Node.js`
  },
  {
    title: 'Hospital Management System',
    summary: `🏥 **Hospital Management System**\n\n• **Strengths**: High impact, efficiency\n• **Weaknesses**: Sensitive data handling\n• **Suggestions**:\n  - Role-based access\n  - Billing automation\n  - Appointment calendar\n\n**Tech**: Angular, Spring Boot, MySQL`
  },
  {
    title: 'Inventory Tracker',
    summary: `📦 **Inventory Tracker**\n\n• **Strengths**: Practical for businesses\n• **Weaknesses**: Barcode reliability\n• **Suggestions**:\n  - Offline sync\n  - Low-stock alerts\n  - Generate reports\n\n**Tech**: React Native, SQLite, Firebase`
  },
  {
    title: 'Job Portal',
    summary: `💼 **Job Portal**\n\n• **Strengths**: High engagement, social impact\n• **Weaknesses**: Competitive market\n• **Suggestions**:\n  - AI job matching\n  - Resume builder\n  - Recruiter dashboard\n\n**Tech**: Vue.js, Django, PostgreSQL`
  },
  {
    title: 'Knowledge Base System',
    summary: `📚 **Knowledge Base System**\n\n• **Strengths**: Content collaboration\n• **Weaknesses**: Version conflicts\n• **Suggestions**:\n  - Markdown support\n  - User access control\n  - Change history tracking\n\n**Tech**: React, Node.js, MongoDB`
  },
  {
    title: 'Language Learning App',
    summary: `🗣️ **Language Learning App**\n\n• **Strengths**: Educational, sticky UX\n• **Weaknesses**: Speech accuracy\n• **Suggestions**:\n  - Daily streaks\n  - Tutor matching\n  - Speech analysis\n\n**Tech**: Flutter, Firebase, Google Cloud Speech`
  },
  {
    title: 'Music Recommendation Engine',
    summary: `🎶 **Music Recommendation Engine**\n\n• **Strengths**: AI-driven personalization\n• **Weaknesses**: Cold start problem\n• **Suggestions**:\n  - Mood-based playlists\n  - Social sharing\n  - Feedback loop\n\n**Tech**: Python, TensorFlow, Spotify API`
  },
  {
    title: 'News Aggregator',
    summary: `📰 **News Aggregator**\n\n• **Strengths**: Centralized feed\n• **Weaknesses**: Source bias\n• **Suggestions**:\n  - Add content filtering\n  - Reader mode\n  - Save for later\n\n**Tech**: React, Node.js, MongoDB`
  },
  {
    title: 'Online Code Editor',
    summary: `💻 **Online Code Editor**\n\n• **Strengths**: Collaboration, education\n• **Weaknesses**: Performance heavy\n• **Suggestions**:\n  - Real-time sync\n  - Syntax themes\n  - Code templates\n\n**Tech**: React, Monaco Editor, WebSockets`
  },
  {
    title: 'Parking Management System',
    summary: `🚗 **Parking Management System**\n\n• **Strengths**: Smart city fit\n• **Weaknesses**: Hardware dependency\n• **Suggestions**:\n  - Spot reservation\n  - Occupancy maps\n  - Payment integration\n\n**Tech**: React Native, Arduino, Node.js`
  },
  {
    title: 'Quiz Application',
    summary: `❓ **Quiz Application**\n\n• **Strengths**: Engaging, good for assessments\n• **Weaknesses**: Limited uniqueness\n• **Suggestions**:\n  - Randomize questions\n  - Timer mode\n  - Leaderboard\n\n**Tech**: Flutter, Firebase`
  },
  {
    title: 'Recipe Recommender',
    summary: `🍽️ **Recipe Recommender**\n\n• **Strengths**: Personal and practical\n• **Weaknesses**: Data quality\n• **Suggestions**:\n  - Dietary filters\n  - Step-by-step UI\n  - User ratings\n\n**Tech**: Python, TensorFlow, React`
  },
  {
    title: 'Social Media Dashboard',
    summary: `📊 **Social Media Dashboard**\n\n• **Strengths**: Useful for marketing\n• **Weaknesses**: API limits\n• **Suggestions**:\n  - Schedule manager\n  - Engagement analytics\n  - Multi-account login\n\n**Tech**: React, Node.js, MongoDB`
  },
  {
    title: 'Task Management System',
    summary: `📋 **Task Management System**\n\n• **Strengths**: Boosts productivity\n• **Weaknesses**: Feature saturation\n• **Suggestions**:\n  - Kanban UI\n  - Deadline reminders\n  - Team roles\n\n**Tech**: Vue.js, Firebase`
  },
];

export default function ChatSuggestionScreen() {
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: '👋 Welcome! Enter your project title and I\'ll help you refine it.\n\nI can:\n• Suggest improvements\n• Identify potential issues\n• Recommend technologies',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(true);
  const [lastApiCall, setLastApiCall] = useState(0);

  const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

  const canMakeApiCall = () => {
    const now = Date.now();
    return now - lastApiCall > 60000;
  };

  const getAIResponse = async (userInput) => {
    if (!canMakeApiCall()) {
      Alert.alert('Rate Limited', 'Please wait a minute.', [{ text: 'OK' }]);
      return generateLocalResponse(userInput);
    }

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.0-pro' });

      const prompt = `As a computer science project advisor, analyze this project title:\n\n"${userInput}"\n\nProvide:\n1. Key strengths\n2. Potential weaknesses\n3. 3 specific improvement suggestions\n\nKeep response under 200 words. Use bullet points.`;

      setLastApiCall(Date.now());
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return text || generateLocalResponse(userInput);
    } catch (error) {
      console.error('Google AI Error:', error);
      setApiAvailable(false);
      return generateLocalResponse(userInput);
    }
  };

  const generateLocalResponse = (title) => {
    const match = projectDatabase.find(p =>
      p.title.toLowerCase() === title.trim().toLowerCase()
    );

    if (match) return match.summary;

    return `✅ **Unique Project**\n\n"${title}" has potential!\n\nEnhancements:\n• User authentication\n• Responsive design\n• Analytics dashboard\n\n**Tech**: MERN stack, Firebase`;
  };

  const sendMessage = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMsg = { from: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setInput('');

    try {
      const aiText = await getAIResponse(input);
      const botMsg = {
        from: 'bot',
        text: aiText,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const errorMsg = {
        from: 'bot',
        text: "⚠️ API unavailable. Here's a local analysis:\n\n" + generateLocalResponse(input),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageBubble,
        item.from === 'user' ? styles.userBubble : styles.botBubble,
      ]}
    >
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.header}>💬 Project Advisor Chat</Text>

      {!apiAvailable && (
        <View style={styles.warningBanner}>
          <Text style={styles.warningText}>Using local analysis (API unavailable)</Text>
        </View>
      )}

      <View style={styles.chatCard}>
        <ImageBackground
          source={require('@/assets/images/chat-bg.jpeg')}
          style={styles.imageBackground}
          imageStyle={{ borderRadius: 15 }}
        >
          <FlatList
            data={messages}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.chatContainer}
            showsVerticalScrollIndicator={false}
          />
          {isLoading && (
            <View style={styles.loadingIndicator}>
              <ActivityIndicator size="small" color="#007AFF" />
              <Text style={styles.loadingText}>Analyzing project...</Text>
            </View>
          )}
        </ImageBackground>

        <View style={styles.inputContainer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Enter project title..."
            placeholderTextColor="#999"
            style={styles.input}
            editable={!isLoading}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity
            onPress={sendMessage}
            style={[styles.sendButton, isLoading && styles.disabledButton]}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.sendButtonText}>Send</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
  },
  warningBanner: {
    backgroundColor: '#FFECB3',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    alignItems: 'center',
  },
  warningText: {
    color: '#FF6F00',
    fontWeight: '500',
  },
  chatCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 15,
    overflow: 'hidden',
    paddingBottom: 10,
  },
  imageBackground: {
    flex: 1,
    padding: 10,
  },
  chatContainer: {
    paddingBottom: 10,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 15,
    marginVertical: 8,
    borderRadius: 15,
  },
  userBubble: {
    backgroundColor: '#e6f0ff',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 5,
  },
  botBubble: {
    backgroundColor: '#f0f0f0',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
    color: '#000',
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopColor: '#e0e0e0',
    borderTopWidth: 1,
    paddingTop: 10,
    marginTop: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#000',
    minHeight: 50,
    paddingVertical: 12,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 10,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
  },
  disabledButton: {
    opacity: 0.7,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    marginHorizontal: 30,
    marginTop: 10,
  },
  loadingText: {
    marginLeft: 10,
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
