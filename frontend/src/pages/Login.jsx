import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFocus = (fieldName) => setFocusedField(fieldName);
  const handleBlur = () => setFocusedField(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      const { role, id, token } = res.data;

      localStorage.setItem("role", role);
      localStorage.setItem("userId", id);
      localStorage.setItem("token", token);

      if (role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/vendor";
      }
    } catch (err) {
      alert(err.response?.data?.error || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.brandContainer}>
          <h1 style={styles.brand}>SavEats</h1>
          <p style={styles.tagline}>Where no meal goes to waste</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.header}>
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>Sign in to continue to your vendor account</p>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="example@gmail.com"
              onChange={handleChange}
              onFocus={() => handleFocus('email')}
              onBlur={handleBlur}
              style={focusedField === 'email' ? {...styles.input, ...styles.inputFocus} : styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <div style={styles.labelContainer}>
              <label style={styles.label}>Password</label>
            </div>
            <input
              name="password"
              type="password"
              placeholder="Enter a strong password"
              onChange={handleChange}
              onFocus={() => handleFocus('password')}
              onBlur={handleBlur}
              style={focusedField === 'password' ? {...styles.input, ...styles.inputFocus} : styles.input}
              required
            />
            <button
                type="button"
                style={styles.forgotButton}
                onClick={() => (window.location.href = "/vendor-forgot-password")}
              >
                Forgot Password?
              </button>
          </div>

          <button 
            type="submit" 
            style={isLoading ? {...styles.loginButton, ...styles.loginButtonLoading} : styles.loginButton}
            disabled={isLoading}
            onMouseOver={(e) => !isLoading && (e.target.style.backgroundColor = '#01062e')}
            onMouseOut={(e) => !isLoading && (e.target.style.backgroundColor = '#02084b')}
          >
            {isLoading ? (
              <div style={styles.loadingContainer}>
                <div style={styles.spinner}></div>
                Signing In...
              </div>
            ) : (
              "Sign In"
            )}
          </button>

          <div style={styles.divider}>
            <span style={styles.dividerText}>or</span>
          </div>

          <div style={styles.signupContainer}>
            <p style={styles.signupText}>Don't have an account?</p>
            <button
              type="button"
              style={styles.signupButton}
              onClick={() => (window.location.href = "/register")}
              onMouseOver={(e) => e.target.style.color = '#01062e'}
              onMouseOut={(e) => e.target.style.color = '#02084b'}
            >
              Create Vendor Account
            </button>
          </div>
        </form>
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
    padding: "48px 40px",
    width: "100%",
    maxWidth: "440px",
    border: "1px solid #f1f5f9",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  },
  brandContainer: {
    marginBottom: "32px",
    textAlign: "center",
  },
  brand: {
    fontSize: "42px",
    fontWeight: "700",
    marginBottom: "8px",
    color: "#02084b",
    letterSpacing: "-0.5px",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #02084b 0%, #1a1aff 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
    textAlign: "center",
  },
  tagline: {
    color: "#64748b",
    fontSize: "16px",
    fontWeight: "500",
    fontStyle: "italic",
    fontFamily: "'Poppins', sans-serif",
    textAlign: "center",
    margin: "0 auto",
  },
  form: { 
    display: "flex", 
    flexDirection: "column",
    textAlign: "center",
  },
  header: {
    marginBottom: "28px",
    textAlign: "center",
  },
  title: { 
    fontSize: "24px", 
    color: "#1e293b", 
    marginBottom: "8px", 
    fontWeight: "600",
    letterSpacing: "-0.3px",
    textAlign: "center",
  },
  subtitle: { 
    color: "#64748b", 
    fontSize: "14px", 
    margin: 0,
    textAlign: "center",
  },
  inputGroup: { 
    marginBottom: "20px",
    textAlign: "center",
  },
  labelContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "6px",
    textAlign: "center",
    width: "100%",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151",
    display: "block",
    textAlign: "left",
    width: "100%",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
    outline: "none",
    textAlign: "left",
  },
  inputFocus: {
    borderColor: "#02084b",
    backgroundColor: "white",
    boxShadow: "0 0 0 3px rgba(2, 8, 75, 0.1)",
  },
  forgotButton: {
    background: "none",
    border: "none",
    color: "#02084b",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    textDecoration: "none",
    padding: 0,
    transition: "color 0.2s ease",
    textAlign: "right",
  },
  loginButton: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    background: "#02084b",
    color: "white",
    cursor: "pointer",
    marginBottom: "24px",
    boxShadow: "0 4px 6px rgba(2, 8, 75, 0.2)",
    transition: "all 0.2s ease",
    position: "relative",
    textAlign: "center",
  },
  loginButtonLoading: {
    opacity: 0.8,
    cursor: "not-allowed",
  },
  loadingContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    textAlign: "center",
  },
  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderTop: "2px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    marginBottom: "24px",
    position: "relative",
    textAlign: "center",
    justifyContent: "center",
  },
  dividerText: {
    padding: "0 15px",
    color: "#94a3b8",
    fontSize: "14px",
    backgroundColor: "white",
    zIndex: 1,
    textAlign: "center",
  },
  signupContainer: { 
    textAlign: "center", 
  },
  signupText: { 
    color: "#64748b", 
    fontSize: "14px", 
    display: "inline",
    margin: 0,
    textAlign: "center",
  },
  signupButton: { 
    background: "none", 
    border: "none", 
    color: "#02084b", 
    fontWeight: "600", 
    cursor: "pointer", 
    fontSize: "14px", 
    padding: "0", 
    marginLeft: "5px", 
    textDecoration: "underline",
    transition: "color 0.2s ease",
    textAlign: "center",
  },
};