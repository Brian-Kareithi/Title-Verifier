import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = { isAdmin: boolean };

export default function DashboardScreen({ isAdmin }: Props) {
  return (
    <View style={styles.container}>
      <Text>{isAdmin ? "Admin Dashboard" : "User Dashboard"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
