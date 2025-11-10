import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";

export default function ForgotPasswordScreen({ navigation }: any) {
  const [step, setStep] = useState(1); // 1: send OTP, 2: verify OTP
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState<number | null>(null);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 1️⃣ Send OTP
  const handleSendOtp = async () => {
    if (!email || !newPassword || !confirmPassword)
      return Alert.alert("Error", "Please fill all fields");

    if (newPassword !== confirmPassword)
      return Alert.alert("Error", "Passwords do not match");

    setLoading(true);
    try {
      const res = await axios.post("http://192.168.18.7:5000/api/auth/forgot-password", { email });
      setUserId(res.data.user_id);
      setStep(2); // move to OTP verification
      Alert.alert("Success", "OTP sent to your email!");
    } catch (err: any) {
      console.error("Error sending OTP:", err);
      Alert.alert("Error", err.response?.data?.error || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // 2️⃣ Verify OTP and reset password
  const handleVerifyOtp = async () => {
    if (!otp || !userId) return Alert.alert("Error", "Missing OTP or user ID");

    setLoading(true);
    try {
      await axios.post("http://192.168.18.7:5000/api/auth/verify-reset-otp", {
        user_id: userId,
        otp,
      });

      await axios.post("http://192.168.18.7:5000/api/auth/reset-password", {
        user_id: userId,
        new_password: newPassword,
      });

      Alert.alert("Success", "Password reset successfully!", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ]);

      // Reset state
      setStep(1);
      setEmail("");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setUserId(null);
    } catch (err: any) {
      console.error("Error verifying OTP or resetting password:", err);
      Alert.alert(
        "Error",
        err.response?.data?.error || "Failed to verify OTP or reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.brand}>SavEats</Text>
        <Text style={styles.tagline}>Where no meal goes to waste</Text>

        {step === 1 ? (
          <>
            <Text style={styles.title}>Reset Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#94a3b8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="New Password"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity style={styles.button} onPress={handleSendOtp} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Send OTP</Text>}
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.title}>Verify OTP</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter OTP"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={otp}
              onChangeText={setOtp}
            />
            <TouchableOpacity style={styles.button} onPress={handleVerifyOtp} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Verify OTP & Reset Password</Text>}
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#f8fafc",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 10,
  },
  brand: {
    fontSize: 36,
    fontWeight: "700",
    color: "#02084b",
    textAlign: "center",
    marginBottom: 6,
  },
  tagline: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#64748b",
    textAlign: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    marginBottom: 12,
    color: "#02084b",
  },
  button: {
    backgroundColor: "#02084b",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
