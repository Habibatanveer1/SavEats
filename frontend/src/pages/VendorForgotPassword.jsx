import { useState } from "react";
import axios from "axios";

export default function VendorForgotPassword() {
  const [step, setStep] = useState(1); // 1 = send OTP, 2 = verify OTP
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleFocus = (fieldName) => setFocusedField(fieldName);
  const handleBlur = () => setFocusedField(null);

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email || !newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );
      setUserId(res.data.user_id); // store user ID for OTP verification
      setStep(2);
      alert("OTP sent to your email!");
    } catch (err) {
      alert(err.response?.data?.error || "Error sending OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify OTP & reset password
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || !userId) {
      alert("Missing OTP or user ID");
      return;
    }

    setIsLoading(true);
    try {
      // Verify OTP
      await axios.post("http://localhost:5000/api/auth/verify-reset-otp", {
        user_id: userId,
        otp,
      });

      // Reset password using previously entered password
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        user_id: userId,
        new_password: newPassword,
      });

      alert("Password reset successfully! You can now log in.");
      window.location.href = "/"; // redirect to login

      // Reset state
      setStep(1);
      setEmail("");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setUserId(null);
    } catch (err) {
      alert(err.response?.data?.error || "Error verifying OTP or resetting password");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    window.location.href = "/";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.brandContainer}>
          <h1 style={styles.brand}>SavEats</h1>
          <p style={styles.tagline}>Where no meal goes to waste</p>
        </div>

        {step === 1 && (
          <form onSubmit={handleSendOtp} style={styles.form}>
            <div style={styles.header}>
              <h2 style={styles.title}>Reset Your Password</h2>
              <p style={styles.subtitle}>Enter your email and new password to receive a verification code</p>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => handleFocus('email')}
                onBlur={handleBlur}
                style={focusedField === 'email' ? {...styles.input, ...styles.inputFocus} : styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>New Password</label>
              <input
                type="password"
                placeholder="Enter your new Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                onFocus={() => handleFocus('newPassword')}
                onBlur={handleBlur}
                style={focusedField === 'newPassword' ? {...styles.input, ...styles.inputFocus} : styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Confirm Password</label>
              <input
                type="password"
                placeholder="Re-Enter your Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onFocus={() => handleFocus('confirmPassword')}
                onBlur={handleBlur}
                style={focusedField === 'confirmPassword' ? {...styles.input, ...styles.inputFocus} : styles.input}
                required
              />
            </div>

            <button 
              type="submit" 
              style={isLoading ? {...styles.primaryButton, ...styles.buttonLoading} : styles.primaryButton}
              disabled={isLoading}
              onMouseOver={(e) => !isLoading && (e.target.style.backgroundColor = '#01062e')}
              onMouseOut={(e) => !isLoading && (e.target.style.backgroundColor = '#02084b')}
            >
              {isLoading ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Sending OTP...
                </div>
              ) : (
                "Send Verification Code"
              )}
            </button>

            <button 
              type="button" 
              style={styles.secondaryButton}
              onClick={handleBackToLogin}
              onMouseOver={(e) => e.target.style.backgroundColor = '#f1f5f9'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Back to Login
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} style={styles.form}>
            <div style={styles.header}>
              <h2 style={styles.title}>Verify Your Email</h2>
              <p style={styles.subtitle}>Enter the verification code sent to your email</p>
              <p style={styles.emailNote}>Code sent to: <strong>{email}</strong></p>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Verification Code</label>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                onFocus={() => handleFocus('otp')}
                onBlur={handleBlur}
                style={focusedField === 'otp' ? {...styles.input, ...styles.inputFocus} : styles.input}
                required
                maxLength={6}
              />
            </div>

            <button 
              type="submit" 
              style={isLoading ? {...styles.primaryButton, ...styles.buttonLoading} : styles.primaryButton}
              disabled={isLoading}
              onMouseOver={(e) => !isLoading && (e.target.style.backgroundColor = '#01062e')}
              onMouseOut={(e) => !isLoading && (e.target.style.backgroundColor = '#02084b')}
            >
              {isLoading ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Verifying...
                </div>
              ) : (
                "Verify & Reset Password"
              )}
            </button>

            <div style={styles.backOptions}>
              <button 
                type="button" 
                style={styles.textButton}
                onClick={() => setStep(1)}
              >
                ← Back to email entry
              </button>
              <button 
                type="button" 
                style={styles.textButton}
                onClick={handleBackToLogin}
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)",
    backgroundSize: "20px 20px",
    padding: "20px",
    fontFamily: "'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "20px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)",
    padding: "40px 36px",
    width: "100%",
    maxWidth: "440px",
    border: "1px solid #f1f5f9",
    textAlign: "center",
  },
  brandContainer: {
    marginBottom: "24px",
    textAlign: "center",
  },
  brand: {
    fontSize: "38px",
    fontWeight: "700",
    marginBottom: "4px",
    color: "#02084b",
    letterSpacing: "-0.5px",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #02084b 0%, #1a1aff 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },
  tagline: {
    color: "#64748b",
    fontSize: "15px",
    fontWeight: "500",
    fontStyle: "italic",
    fontFamily: "'Poppins', sans-serif",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    textAlign: "center",
  },
  header: {
    marginBottom: "20px",
    textAlign: "center",
  },
  title: {
    fontSize: "22px",
    color: "#1e293b",
    marginBottom: "6px",
    fontWeight: "600",
    letterSpacing: "-0.3px",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "14px",
    margin: "0 0 4px 0",
    lineHeight: "1.4",
  },
  emailNote: {
    color: "#475569",
    fontSize: "13px",
    margin: 0,
    fontStyle: "italic",
  },
  inputGroup: {
    marginBottom: "16px",
    textAlign: "left",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151",
    display: "block",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
    outline: "none",
  },
  inputFocus: {
    borderColor: "#02084b",
    backgroundColor: "white",
    boxShadow: "0 0 0 3px rgba(2, 8, 75, 0.1)",
  },
  primaryButton: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    background: "#02084b",
    color: "white",
    cursor: "pointer",
    marginBottom: "12px",
    boxShadow: "0 4px 6px rgba(2, 8, 75, 0.2)",
    transition: "all 0.2s ease",
  },
  buttonLoading: {
    opacity: 0.8,
    cursor: "not-allowed",
  },
  secondaryButton: {
    width: "100%",
    padding: "10px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "500",
    background: "transparent",
    color: "#64748b",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  textButton: {
    background: "none",
    border: "none",
    color: "#02084b",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "6px 0",
    textDecoration: "underline",
    transition: "color 0.2s ease",
  },
  backOptions: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginTop: "12px",
  },
  loadingContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderTop: "2px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};