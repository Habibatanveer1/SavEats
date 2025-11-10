import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleFocus = (fieldName) => setFocusedField(fieldName);
  const handleBlur = () => setFocusedField(null);

  // --- Send OTP ---
  const handleSendOtp = async () => {
    if (!name || !email || !password || !phoneNumber) {
      alert("Please fill all fields");
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/vendor/register", {
        name,
        email,
        password,
        phone_number: phoneNumber,
      });
      console.log("Backend response:", res.data);
      setUserId(res.data.userId || res.data.user_id);
      setStep(2);
      alert(res.data.message || "OTP sent to your email!");
    } catch (error) {
      console.error("Error sending OTP:", error);
      const msg = error.response?.data?.error || error.response?.data?.message || "Something went wrong while sending OTP.";
      alert(msg);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Verify OTP ---
  const handleVerifyOtp = async () => {
    if (!otp) {
      alert("Enter OTP first");
      return;
    }

    setIsLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/verify-otp", {
        user_id: userId,
        otp,
      });
      alert("Account created successfully!");
      window.location.href = "/";
    } catch (error) {
      console.error("Error verifying OTP:", error);
      alert(error.response?.data?.error || "Invalid OTP");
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

        {step === 1 ? (
          <div style={styles.form}>
            <div style={styles.header}>
              <h2 style={styles.title}>Create Vendor Account</h2>
              <p style={styles.subtitle}>Join us in reducing food waste</p>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                placeholder="Example Restaurant"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => handleFocus('name')}
                onBlur={handleBlur}
                style={focusedField === 'name' ? {...styles.input, ...styles.inputFocus} : styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="example@restaurant.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => handleFocus('email')}
                onBlur={handleBlur}
                style={focusedField === 'email' ? {...styles.input, ...styles.inputFocus} : styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Enter a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => handleFocus('password')}
                onBlur={handleBlur}
                style={focusedField === 'password' ? {...styles.input, ...styles.inputFocus} : styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Phone Number</label>
              <input
                type="text"
                placeholder="0000-0000000"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                onFocus={() => handleFocus('phone')}
                onBlur={handleBlur}
                style={focusedField === 'phone' ? {...styles.input, ...styles.inputFocus} : styles.input}
              />
            </div>

            <button 
              onClick={handleSendOtp}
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

            <div style={styles.loginContainer}>
              <p style={styles.loginText}>Already have an account?</p>
              <button 
                type="button" 
                style={styles.loginButton}
                onClick={handleBackToLogin}
                onMouseOver={(e) => e.target.style.color = '#01062e'}
                onMouseOut={(e) => e.target.style.color = '#02084b'}
              >
                Sign In
              </button>
            </div>
          </div>
        ) : (
          <div style={styles.form}>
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
                maxLength={6}
              />
            </div>

            <button 
              onClick={handleVerifyOtp}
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
                "Create Account"
              )}
            </button>

            <div style={styles.backOptions}>
              <button 
                type="button" 
                style={styles.textButton}
                onClick={() => setStep(1)}
              >
                ← Back to registration
              </button>
              <button 
                type="button" 
                style={styles.textButton}
                onClick={handleBackToLogin}
              >
                Back to Login
              </button>
            </div>
          </div>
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
};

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
    padding: "32px 30px",
    width: "100%",
    maxWidth: "420px",
    border: "1px solid #f1f5f9",
    textAlign: "center",
  },
  brandContainer: {
    marginBottom: "20px",
    textAlign: "center",
  },
  brand: {
    fontSize: "36px",
    fontWeight: "700",
    marginBottom: "2px",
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
    fontSize: "14px",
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
    marginBottom: "16px",
    textAlign: "center",
  },
  title: {
    fontSize: "20px",
    color: "#1e293b",
    marginBottom: "4px",
    fontWeight: "600",
    letterSpacing: "-0.3px",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "13px",
    margin: "0 0 2px 0",
    lineHeight: "1.3",
  },
  emailNote: {
    color: "#475569",
    fontSize: "12px",
    margin: 0,
    fontStyle: "italic",
  },
  inputGroup: {
    marginBottom: "14px",
    textAlign: "left",
  },
  label: {
    fontSize: "13px",
    fontWeight: "500",
    color: "#374151",
    display: "block",
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    padding: "11px 13px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "14px",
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
    padding: "11px",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    background: "#02084b",
    color: "white",
    cursor: "pointer",
    marginBottom: "10px",
    boxShadow: "0 4px 6px rgba(2, 8, 75, 0.2)",
    transition: "all 0.2s ease",
  },
  buttonLoading: {
    opacity: 0.8,
    cursor: "not-allowed",
  },
  loginContainer: {
    textAlign: "center",
    marginTop: "6px",
  },
  loginText: {
    color: "#64748b",
    fontSize: "13px",
    display: "inline",
    margin: 0,
  },
  loginButton: {
    background: "none",
    border: "none",
    color: "#02084b",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "13px",
    padding: "0",
    marginLeft: "4px",
    textDecoration: "underline",
    transition: "color 0.2s ease",
  },
  textButton: {
    background: "none",
    border: "none",
    color: "#02084b",
    fontSize: "12px",
    fontWeight: "500",
    cursor: "pointer",
    padding: "5px 0",
    textDecoration: "underline",
    transition: "color 0.2s ease",
  },
  backOptions: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    marginTop: "10px",
  },
  loadingContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
  },
  spinner: {
    width: "14px",
    height: "14px",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderTop: "2px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};

export default Register;