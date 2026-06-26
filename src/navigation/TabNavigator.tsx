import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import HomeScreen from "../screens/app/HomeScreen";
import ChatScreen from "../screens/app/ChatScreen";
import DashboardScreen from "../screens/app/DashboardScreen";
import ProfileScreen from "../screens/app/ProfileScreen";
import { TabParamList } from "../types";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator id={undefined as any}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#0C2340",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: { paddingBottom: 8, paddingTop: 8, height: 60 },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="search" size={24} color={color} /> }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="chatbubbles" size={22} color={color} /> }}
      />
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={22} color={color} /> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="person" size={22} color={color} /> }}
      />
    </Tab.Navigator>
  );
}
