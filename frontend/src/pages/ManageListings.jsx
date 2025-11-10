import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function ManageListings({ user }) {
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForms, setEditForms] = useState({});
  const fileInputRef = useRef({});

  useEffect(() => {
    fetchListings();
    fetchCategories();
  }, []);

  const fetchListings = async () => {
    if (!user) return;
    try {
      const res = await axios.get(
        `http://localhost:5000/api/listings/vendor/${user.id}`
      );
      setListings(res.data);
    } catch (err) {
      console.error("Error fetching listings:", err);
      alert("Failed to load listings");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const getImageUrl = (imageName) =>
    imageName ? `http://localhost:5000/uploads/${imageName}` : null;

  const handleEdit = (listing) => {
    setEditing(listing.listing_id);
    setEditForms((prev) => ({
      ...prev,
      [listing.listing_id]: {
        food_name: listing.food_name,
        category_id: listing.category_id,
        description: listing.description || "",
        price: listing.price,
        quantity: listing.quantity,
        location: listing.location,
        expiry_date: listing.expiry_date
          ? listing.expiry_date.slice(0, 16)
          : "",
        image: listing.image,
        imagePreview: getImageUrl(listing.image),
        imageFile: null,
        hasNewImage: false,
      },
    }));
  };

  const handleChange = (listingId, e) => {
    setEditForms((prev) => ({
      ...prev,
      [listingId]: {
        ...prev[listingId],
        [e.target.name]: e.target.value,
      },
    }));
  };

  const handleImageChange = (listingId, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForms((prev) => ({
          ...prev,
          [listingId]: {
            ...prev[listingId],
            imagePreview: reader.result,
            imageFile: file,
            hasNewImage: true,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileButtonClick = (listingId) => {
    if (fileInputRef.current[listingId]) {
      fileInputRef.current[listingId].click();
    }
  };

  const handleUpdate = async (id) => {
    const formData = editForms[id];
    if (!formData) return;

    try {
      const updateData = new FormData();
      Object.keys(formData).forEach((key) => {
        if (!["image", "imagePreview", "imageFile", "hasNewImage"].includes(key)) {
          updateData.append(key, formData[key]);
        }
      });

      if (formData.imageFile) updateData.append("image", formData.imageFile);

      await axios.put(`http://localhost:5000/api/listings/${id}`, updateData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Listing updated successfully!");
      cancelEdit(id);
      fetchListings();
    } catch (error) {
      console.error("Error updating listing:", error);
      alert("Error updating listing");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this listing? This cannot be undone.")) {
      try {
        await axios.delete(`http://localhost:5000/api/listings/${id}`);
        alert("Listing deleted successfully!");
        fetchListings();
      } catch (error) {
        console.error("Error deleting:", error);
        alert("Error deleting listing");
      }
    }
  };

  const cancelEdit = (listingId = null) => {
    const idToRemove = listingId || editing;
    if (idToRemove) {
      setEditForms((prev) => {
        const newForms = { ...prev };
        delete newForms[idToRemove];
        return newForms;
      });
      if (fileInputRef.current[idToRemove]) {
        fileInputRef.current[idToRemove].value = "";
      }
    }
    setEditing(null);
  };

  if (loading)
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading your listings...</p>
      </div>
    );

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Manage Your Listings</h2>
        <p style={styles.subtitle}>View, edit, or delete your food listings</p>
      </div>

      {listings.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🍽️</div>
          <h3 style={styles.emptyTitle}>No Listings Found</h3>
          <p style={styles.emptyText}>You haven't created any listings yet.</p>
        </div>
      ) : (
        <div style={styles.listingGrid}>
          {listings.map((listing) => {
            const form = editForms[listing.listing_id];
            return (
              <div key={listing.listing_id} style={styles.listingCard}>
                {editing === listing.listing_id && form ? (
                  <div style={styles.editForm}>
                    <div style={styles.editHeader}>
                      <h3 style={styles.editTitle}>Edit Listing</h3>
                      <p style={styles.editSubtitle}>Update your food listing details</p>
                    </div>

                    {/* Image Section */}
                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Food Image</label>
                      <div style={styles.fileInputContainer}>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageChange(listing.listing_id, e)}
                          ref={(el) => (fileInputRef.current[listing.listing_id] = el)}
                          style={styles.fileInput}
                        />
                        <div style={styles.fileInputLabel}>
                          {form.imageFile ? form.imageFile.name : "No file chosen"}
                        </div>
                        <button 
                          type="button" 
                          style={styles.fileButton}
                          onClick={() => handleFileButtonClick(listing.listing_id)}
                        >
                          Browse
                        </button>
                      </div>
                      {(form.image && !form.hasNewImage) || form.imagePreview ? (
                        <img
                          src={form.imagePreview || getImageUrl(form.image)}
                          alt="Preview"
                          style={styles.imagePreview}
                        />
                      ) : (
                        <div style={styles.noImage}>No Image Available</div>
                      )}
                    </div>

                    {/* Form Fields */}
                    <div style={styles.formGrid}>
                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Food Name *</label>
                        <input
                          name="food_name"
                          value={form.food_name}
                          onChange={(e) => handleChange(listing.listing_id, e)}
                          placeholder="e.g., Fresh Apples"
                          style={styles.input}
                          required
                        />
                      </div>

                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Category *</label>
                        <select
                          name="category_id"
                          value={form.category_id}
                          onChange={(e) => handleChange(listing.listing_id, e)}
                          style={styles.select}
                          required
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat.category_id} value={cat.category_id}>
                              {cat.category_name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Price (Rs) *</label>
                        <input
                          type="number"
                          name="price"
                          value={form.price}
                          onChange={(e) => handleChange(listing.listing_id, e)}
                          placeholder="e.g., 250"
                          style={styles.input}
                          required
                        />
                      </div>

                      <div style={styles.inputGroup}>
                        <label style={styles.label}>Quantity *</label>
                        <input
                          name="quantity"
                          value={form.quantity}
                          onChange={(e) => handleChange(listing.listing_id, e)}
                          placeholder="e.g., 2 plates, 500g"
                          style={styles.input}
                          required
                        />
                      </div>
                    </div>

                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Location *</label>
                      <input
                        name="location"
                        value={form.location}
                        onChange={(e) => handleChange(listing.listing_id, e)}
                        placeholder="Enter pickup location"
                        style={styles.input}
                        required
                      />
                    </div>

                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Expiry Date & Time *</label>
                      <input
                        type="datetime-local"
                        name="expiry_date"
                        value={form.expiry_date}
                        onChange={(e) => handleChange(listing.listing_id, e)}
                        style={styles.input}
                        required
                      />
                    </div>

                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Description</label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={(e) => handleChange(listing.listing_id, e)}
                        placeholder="Describe the food item, ingredients, packaging, etc."
                        style={styles.textarea}
                        rows="3"
                      />
                    </div>

                    <div style={styles.listingActions}>
                      <button
                        onClick={() => handleUpdate(listing.listing_id)}
                        style={styles.primaryButton}
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => cancelEdit(listing.listing_id)}
                        style={styles.secondaryButton}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {listing.image ? (
                      <img
                        src={getImageUrl(listing.image)}
                        alt={listing.food_name}
                        style={styles.imagePreviewLarge}
                      />
                    ) : (
                      <div style={styles.noImageLarge}>No Image Available</div>
                    )}
                    
                    <div style={styles.listingContent}>
                      <h3 style={styles.foodName}>{listing.food_name}</h3>
                      <div style={styles.price}>Rs {listing.price}</div>
                      <div style={styles.category}>{listing.category_name}</div>
                      {listing.description && (
                        <p style={styles.description}>{listing.description}</p>
                      )}
                      <div style={styles.listingMeta}>
                        <span style={styles.metaItem}>📍 {listing.location}</span>
                        {listing.expiry_date && (
                          <span style={styles.metaItem}>
                            ⏰ {new Date(listing.expiry_date).toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div style={styles.listingActions}>
                      <button
                        onClick={() => handleEdit(listing)}
                        style={styles.outlineButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(listing.listing_id)}
                        style={styles.dangerButton}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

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
    padding: "0",
  },
  header: {
    marginBottom: "32px",
    textAlign: "center",
  },
  title: {
    fontSize: "28px",
    color: "#1e293b",
    marginBottom: "8px",
    fontWeight: "600",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "16px",
    margin: 0,
  },
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "400px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #02084b",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "16px",
  },
  loadingText: {
    color: "#64748b",
    fontSize: "16px",
    fontWeight: "500",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 40px",
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    border: "2px dashed #e2e8f0",
  },
  emptyIcon: {
    fontSize: "64px",
    marginBottom: "20px",
  },
  emptyTitle: {
    fontSize: "20px",
    color: "#1e293b",
    marginBottom: "8px",
    fontWeight: "600",
  },
  emptyText: {
    color: "#64748b",
    fontSize: "16px",
    margin: 0,
  },
  listingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))",
    gap: "24px",
  },
  listingCard: {
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
    padding: "24px",
    border: "1px solid #f1f5f9",
    transition: "all 0.3s ease",
  },
  editForm: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  editHeader: {
    textAlign: "center",
    marginBottom: "8px",
  },
  editTitle: {
    fontSize: "20px",
    color: "#1e293b",
    marginBottom: "4px",
    fontWeight: "600",
  },
  editSubtitle: {
    color: "#64748b",
    fontSize: "14px",
    margin: 0,
  },
  imagePreview: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
    marginTop: "8px",
  },
  imagePreviewLarge: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "16px",
  },
  noImage: {
    width: "100%",
    height: "150px",
    backgroundColor: "#f8fafc",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748b",
    fontSize: "14px",
    border: "2px dashed #e2e8f0",
    marginTop: "8px",
  },
  noImageLarge: {
    width: "100%",
    height: "200px",
    backgroundColor: "#f8fafc",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748b",
    fontSize: "16px",
    border: "2px dashed #e2e8f0",
    marginBottom: "16px",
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
    fontSize: "14px",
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
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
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
    fontSize: "14px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
  },
  select: {
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "14px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
    cursor: "pointer",
  },
  textarea: {
    padding: "12px 14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "14px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
    outline: "none",
    resize: "vertical",
    fontFamily: "inherit",
    minHeight: "80px",
  },
  listingContent: {
    marginBottom: "16px",
  },
  foodName: {
    fontSize: "18px",
    color: "#1e293b",
    marginBottom: "8px",
    fontWeight: "600",
  },
  price: {
    fontSize: "20px",
    color: "#02084b",
    fontWeight: "700",
    marginBottom: "4px",
  },
  category: {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "8px",
    fontWeight: "500",
  },
  description: {
    fontSize: "14px",
    color: "#475569",
    lineHeight: "1.5",
    marginBottom: "12px",
  },
  listingMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  metaItem: {
    fontSize: "13px",
    color: "#64748b",
  },
  listingActions: {
    display: "flex",
    gap: "10px",
    marginTop: "16px",
  },
  primaryButton: {
    flex: 1,
    padding: "12px 16px",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    background: "#02084b",
    color: "white",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  outlineButton: {
    flex: 1,
    padding: "12px 16px",
    border: "1px solid #02084b",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    background: "transparent",
    color: "#02084b",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  secondaryButton: {
    flex: 1,
    padding: "12px 16px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    background: "transparent",
    color: "#64748b",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  dangerButton: {
    flex: 1,
    padding: "12px 16px",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};