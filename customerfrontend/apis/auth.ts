import axios from "axios";

// 👇 Use correct IP based on your setup
// 👉 Android emulator: "http://10.0.2.2:5000/api/auth"
// 👉 Physical phone: "http://<your-laptop-ip>:5000/api/auth"
const API_BASE = "http://192.168.18.7:5000/api/auth";

// ---------------- Customer Registration ----------------
export const registerCustomer = (data: {
  name: string;
  email: string;
  password: string;
  phone_number: string;
}) => axios.post(`${API_BASE}/customer/register`, data);

// ---------------- OTP Verification ----------------
export const verifyOtp = (data: { user_id: number; otp: string }) =>
  axios.post(`${API_BASE}/verify-otp`, data);

export const resendOtp = (data: { email: string }) =>
  axios.post(`${API_BASE}/resend-otp`, data);


// ---------------- Login ----------------
export const loginUser = (data: { email: string; password: string }) =>
  axios.post(`${API_BASE}/login`, data);

// ---------------- Forgot / Reset Password ----------------
export const forgotPassword = (data: { email: string }) =>
  axios.post(`${API_BASE}/forgot-password`, data);

export const verifyResetOtp = (data: { user_id: number; otp: string }) =>
  axios.post(`${API_BASE}/verify-reset-otp`, data);

export const resetPassword = (data: { user_id: number; new_password: string }) =>
  axios.post(`${API_BASE}/reset-password`, data);
