import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import CustomerScreen from "./screens/CustomerScreen";
import DetailsScreen from "./screens/DetailsScreen";
import OTPScreen from "./screens/OTPScreen";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";

const Stack = createNativeStackNavigator();

// Custom header component
function SavEatsHeader() {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>SavEats</Text>
      <Text style={styles.headerSubtitle}>Where no meal goes to waste!</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: "#f8fafc" }, // header background
          headerTitle: () => <SavEatsHeader />, // use custom header
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Customer" component={CustomerScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="OTP" component={OTPScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#02084b",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#02084b",
  },
});
