const db = require("../config/db");

const Listing = {
  create: (data, callback) => {
    const sql = `INSERT INTO food_listing
      (food_name, category_id, description, price, quantity, location, expiry_date, user_id, status_id, created_at, image)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, NOW(), ?)`;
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
        data.user_id,
        data.image,
      ],
      callback
    );
  },

  getByVendor: (userId, callback) => {
    const sql = `SELECT f.*, c.category_name, s.status_name
                 FROM food_listing f
                 LEFT JOIN category c ON f.category_id=c.category_id
                 LEFT JOIN status s ON f.status_id=s.status_id
                 WHERE f.user_id=?`;
    db.query(sql, [userId], callback);
  },

  delete: (listingId, callback) => {
    db.query(
      "DELETE FROM food_listing WHERE listing_id=?",
      [listingId],
      callback
    );
  },
};

module.exports = Listing;
