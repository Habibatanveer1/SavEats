import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { verifyOtp, resendOtp } from "../apis/auth";

export default function OTPScreen({ route, navigation }: any) {
  const { email, user_id } = route.params || {};
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    if (!otp) return Alert.alert("Error", "Enter OTP");
    if (!user_id) return Alert.alert("Error", "User ID is missing");

    try {
      const res = await verifyOtp({ user_id, otp });
      Alert.alert("Success", res.data.message || "Verified successfully!");
      const token = res.data.token;
      console.log("JWT Token after verification:", token);

      navigation.reset({ index: 0, routes: [{ name: "Customer" }] });
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.error || "OTP verification failed");
    }
  };

  const handleResend = async () => {
    try {
      await resendOtp({ email });
      Alert.alert("Success", "OTP resent to your email.");
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.error || "Failed to resend OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP sent to {email}</Text>
      <TextInput
        style={styles.input}
        placeholder="6-digit OTP"
        keyboardType="number-pad"
        onChangeText={setOtp}
      />
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.btnText}>Verify OTP</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleResend}>
        <Text style={styles.link}>Resend OTP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 18, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 12, borderRadius: 8 },
  button: { backgroundColor: "#4CAF50", padding: 12, borderRadius: 8, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },
  link: { color: "#4CAF50", textAlign: "center", marginTop: 10 },
});
