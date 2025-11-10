const Listing = require("../models/listingModel");
const db = require("../config/db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Multer setup: save files to 'uploads/' folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

const listingController = {
  uploadMiddleware: upload.single("image"),

  createListing: (req, res) => {
    if (!req.body.user_id) return res.status(400).json({ error: "User ID missing" });

    const data = {
      ...req.body,
      image: req.file ? req.file.filename : null,
    };

    Listing.create(data, (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Listing added!" });
    });
  },

  getVendorListings: (req, res) => {
    const userId = parseInt(req.params.id, 10);
    if (!userId) return res.status(400).json({ error: "Invalid user ID" });

    Listing.getByVendor(userId, (err, listings) => {
      if (err) return res.status(500).json(err);
      res.json(listings);
    });
  },

  getAllListings: (req, res) => {
    const sql = `
      SELECT l.listing_id, l.food_name, l.description, l.price, l.quantity, l.location,
             l.expiry_date, l.image, c.category_name, s.status_name
      FROM food_listing l
      LEFT JOIN category c ON l.category_id = c.category_id
      LEFT JOIN status s ON l.status_id = s.status_id
    `;

    db.query(sql, (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    });
  },

  deleteListing: (req, res) => {
    const listingId = parseInt(req.params.id, 10);
    if (!listingId) return res.status(400).json({ error: "Invalid listing ID" });

    Listing.delete(listingId, (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Listing deleted!" });
    });
  },

  getCategories: (req, res) => {
    console.log("GET /categories called");
    db.query("SELECT * FROM category", (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    });
  },

  updateListing: (req, res) => {
    const listingId = parseInt(req.params.id, 10);
    if (!listingId) return res.status(400).json({ error: "Invalid listing ID" });

    const data = { ...req.body };
    if (req.file) data.image = req.file.filename;

    const sql = `UPDATE food_listing SET 
        food_name=?, category_id=?, description=?, price=?, quantity=?, location=?, expiry_date=?, image=COALESCE(?, image)
        WHERE listing_id=?`;

    db.query(
      sql,
      [
        data.food_name,
        data.category_id,
        data.description,
        data.price,
        data.quantity,
        data.location,
        data.expiry_date,
        data.image || null,
        listingId,
      ],
      (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Listing updated!" });
      }
    );
  },
};

module.exports = listingController;
