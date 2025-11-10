import { useState, useEffect } from "react";
import AddListing from "./AddListing";
import ManageListings from "./ManageListings";

export default function VendorPage() {
  const [activeTab, setActiveTab] = useState("add");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");
    if (!role || role !== "vendor") {
      window.location.href = "/login";
      return;
    }
    setUser({ id: parseInt(userId, 10), role });
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  if (!user) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* NavBar */}
      <nav style={styles.navbar}>
        <h1 style={styles.brand}>SavEats</h1>
        <h2 style={styles.title}>Vendor Portal</h2>
        <div style={styles.navButtons}>
          <button
            style={activeTab === "add" ? {...styles.navButton, ...styles.activeNavButton} : styles.navButton}
            onClick={() => setActiveTab("add")}
          >
            Add Listing
          </button>
          <button
            style={activeTab === "manage" ? {...styles.navButton, ...styles.activeNavButton} : styles.navButton}
            onClick={() => setActiveTab("manage")}
          >
            Manage Listings
          </button>
          <button 
            style={styles.logoutButton}
            onClick={handleLogout}
            onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Content */}
      <div style={styles.content}>
        {user && activeTab === "add" && <AddListing user={user} />}
        {user && activeTab === "manage" && <ManageListings user={user} />}
      </div>
    </div>
  );
}

// Styling
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    fontFamily: "'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  },
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
  },
  spinner: {
    width: "32px",
    height: "32px",
    border: "3px solid #e2e8f0",
    borderTop: "3px solid #02084b",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "12px",
  },
  loadingText: {
    color: "#64748b",
    fontSize: "16px",
    fontWeight: "500",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 32px",
    backgroundColor: "white",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
    borderBottom: "1px solid #f1f5f9",
    position: "relative",
  },
  brand: {
    fontSize: "36px",
    fontWeight: "700",
    margin: 0,
    background: "linear-gradient(135deg, #02084b 0%, #1a1aff 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },
  title: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    fontSize: "28px",
    fontWeight: "600",
    color: "#02084b",
  },
  navButtons: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  navButton: {
    padding: "14px 28px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    cursor: "pointer",
    backgroundColor: "transparent",
    color: "#64748b",
    fontSize: "16px",
    fontWeight: "500",
    transition: "all 0.2s ease",
  },
  activeNavButton: {
    backgroundColor: "#02084b",
    color: "white",
    borderColor: "#02084b",
    fontWeight: "600",
  },
  logoutButton: {
    padding: "14px 28px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    backgroundColor: "#ef4444",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    transition: "all 0.2s ease",
  },
  content: { 
    padding: "32px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
};

// Add spinner animation
const spinnerStyle = document.createElement('style');
spinnerStyle.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(spinnerStyle);
