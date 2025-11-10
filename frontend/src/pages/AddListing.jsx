import { useState, useEffect } from "react";
import axios from "axios";

export default function AddListing({ user }) {
  const [form, setForm] = useState({
    food_name: "",
    category_id: "",
    description: "",
    price: "",
    quantity: "",
    location: "",
    expiry_date: "",
    image: null,
  });

  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const fileInputRef = useState(null);

  // Fetch categories from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error loading categories:", err));
  }, []);

  const handleFocus = (fieldName) => setFocusedField(fieldName);
  const handleBlur = () => setFocusedField(null);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleFileButtonClick = () => {
    // Create a temporary file input and trigger click
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = (e) => {
      if (e.target.files[0]) {
        setForm({ ...form, image: e.target.files[0] });
      }
    };
    fileInput.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("User not found");

    setIsLoading(true);
    const data = new FormData();
    data.append("user_id", user.id);
    data.append("food_name", form.food_name);
    data.append("category_id", Number(form.category_id));
    data.append("description", form.description);
    data.append("price", Number(form.price));
    data.append("quantity", Number(form.quantity));
    data.append("location", form.location);
    data.append("expiry_date", form.expiry_date);
    if (form.image) data.append("image", form.image);

    try {
      await axios.post("http://localhost:5000/api/listings", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Listing added successfully!");

      // reset form
      setForm({
        food_name: "",
        category_id: "",
        description: "",
        price: "",
        quantity: "",
        location: "",
        expiry_date: "",
        image: null,
      });
    } catch (err) {
      console.error("Error adding listing:", err);
      alert("Error adding listing");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Add New Food Listing</h2>
          <p style={styles.subtitle}>Share your surplus food with those in need</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Food Image */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Food Image</label>
            <div style={styles.fileInputContainer}>
              <input
                type="file"
                name="image"
                onChange={handleChange}
                style={styles.fileInput}
                accept="image/*"
                ref={fileInputRef}
              />
              <div style={styles.fileInputLabel}>
                {form.image ? form.image.name : "No file chosen"}
              </div>
              <button 
                type="button" 
                style={styles.fileButton}
                onClick={handleFileButtonClick}
              >
                Browse
              </button>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.column}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Food Name *</label>
                <input
                  name="food_name"
                  placeholder="e.g., Fresh Pizza Margherita"
                  value={form.food_name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('food_name')}
                  onBlur={handleBlur}
                  style={focusedField === 'food_name' ? {...styles.input, ...styles.inputFocus} : styles.input}
                  required
                />
              </div>
            </div>
            <div style={styles.column}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Category *</label>
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                  onFocus={() => handleFocus('category')}
                  onBlur={handleBlur}
                  style={focusedField === 'category' ? {...styles.select, ...styles.inputFocus} : styles.select}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.category_id} value={c.category_id}>
                      {c.category_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.column}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Price (Rs) *</label>
                <input
                  name="price"
                  type="number"
                  placeholder="e.g., 250"
                  value={form.price}
                  onChange={handleChange}
                  onFocus={() => handleFocus('price')}
                  onBlur={handleBlur}
                  style={focusedField === 'price' ? {...styles.input, ...styles.inputFocus} : styles.input}
                  required
                />
              </div>
            </div>
            <div style={styles.column}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Quantity *</label>
                <input
                  name="quantity"
                  placeholder="e.g., 2 plates, 500g"
                  value={form.quantity}
                  onChange={handleChange}
                  onFocus={() => handleFocus('quantity')}
                  onBlur={handleBlur}
                  style={focusedField === 'quantity' ? {...styles.input, ...styles.inputFocus} : styles.input}
                  required
                />
              </div>
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Location *</label>
            <input
              name="location"
              placeholder="Enter pickup location"
              value={form.location}
              onChange={handleChange}
              onFocus={() => handleFocus('location')}
              onBlur={handleBlur}
              style={focusedField === 'location' ? {...styles.input, ...styles.inputFocus} : styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Expiry Date & Time *</label>
            <input
              name="expiry_date"
              type="datetime-local"
              value={form.expiry_date}
              onChange={handleChange}
              onFocus={() => handleFocus('expiry')}
              onBlur={handleBlur}
              style={focusedField === 'expiry' ? {...styles.input, ...styles.inputFocus} : styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              name="description"
              placeholder="Describe the food item, ingredients, packaging, etc."
              value={form.description}
              onChange={handleChange}
              onFocus={() => handleFocus('description')}
              onBlur={handleBlur}
              style={focusedField === 'description' ? {...styles.textarea, ...styles.inputFocus} : styles.textarea}
              rows="4"
            />
          </div>

          <button 
            type="submit" 
            style={isLoading ? {...styles.submitButton, ...styles.buttonLoading} : styles.submitButton}
            disabled={isLoading}
            onMouseOver={(e) => !isLoading && (e.target.style.backgroundColor = '#01062e')}
            onMouseOut={(e) => !isLoading && (e.target.style.backgroundColor = '#02084b')}
          >
            {isLoading ? (
              <div style={styles.loadingContainer}>
                <div style={styles.spinner}></div>
                Adding Listing...
              </div>
            ) : (
              "Post Food Listing"
            )}
          </button>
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
    padding: "20px 0",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    padding: "32px",
    border: "1px solid #f1f5f9",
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
  },
  subtitle: {
    color: "#64748b",
    fontSize: "15px",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  row: {
    display: "flex",
    gap: "20px",
  },
  column: {
    flex: 1,
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151",
    marginBottom: "6px",
  },
  input: {
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
  },
  select: {
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
    cursor: "pointer",
  },
  textarea: {
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit",
  },
  inputFocus: {
    borderColor: "#02084b",
    backgroundColor: "white",
    boxShadow: "0 0 0 3px rgba(2, 8, 75, 0.1)",
  },
  fileInputContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  fileInput: {
    display: "none",
  },
  fileInputLabel: {
    flex: 1,
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "15px",
    backgroundColor: "#f8fafc",
    color: "#64748b",
  },
  fileButton: {
    padding: "12px 20px",
    border: "1px solid #02084b",
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "#02084b",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  submitButton: {
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    background: "#02084b",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(2, 8, 75, 0.2)",
    transition: "all 0.2s ease",
    marginTop: "10px",
  },
  buttonLoading: {
    opacity: 0.8,
    cursor: "not-allowed",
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