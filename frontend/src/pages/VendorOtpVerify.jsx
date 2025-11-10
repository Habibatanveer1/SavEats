import { useState, useEffect } from "react";
import axios from "axios";

export default function VendorOtpVerify() {
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState("");

  // Get user_id from localStorage after registration
  useEffect(() => {
    const storedUserId = localStorage.getItem("user_id");
    if (storedUserId) setUserId(storedUserId);
  }, []);

  const handleVerify = async () => {
    if (!otp) {
      alert("Please enter the OTP.");
      return;
    }

    if (!userId) {
      alert("User ID not found. Please register again.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", {
        user_id: userId,
        otp,
      });

      alert(res.data.message || "OTP verified successfully!");
      localStorage.removeItem("user_id"); // Clear stored user_id
      window.location.href = "/vendor"; // Redirect to vendor dashboard
    } catch (error) {
      console.error(error.response?.data || error);
      alert(
        error.response?.data?.error ||
          "Invalid or expired OTP. Please request a new one."
      );
    }
  };

  const handleResend = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/resend-otp", {
        email: localStorage.getItem("email"), // make sure you store email after registration
      });

      alert(res.data.message || "OTP resent successfully!");
    } catch (error) {
      console.error(error.response?.data || error);
      alert(error.response?.data?.error || "Failed to resend OTP.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Verify OTP</h2>
      <input
        type="text"
        placeholder="Enter your OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={handleVerify}
          style={{ marginRight: "10px", padding: "10px" }}
        >
          Verify
        </button>
        <button onClick={handleResend} style={{ padding: "10px" }}>
          Resend OTP
        </button>
      </div>
    </div>
  );
}
