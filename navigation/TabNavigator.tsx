import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/Home";
import DashboardScreen from "../screens/DashboardScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../App";

export type TabParamList = {
  Home: undefined;
  Dashboard: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

type Props = {
  route: RouteProp<RootStackParamList, "Main">;
};

export default function TabNavigator({ route }: Props) {
  const { isAdmin } = route.params;

  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Dashboard"
        children={() => <DashboardScreen isAdmin={isAdmin} />}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
