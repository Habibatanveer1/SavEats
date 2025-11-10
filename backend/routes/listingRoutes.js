const express = require("express");
const router = express.Router();
const listingController = require("../controllers/listingController");

// GET all categories
router.get("/categories", listingController.getCategories);

// GET all listings (all vendors)
router.get("/listings/all", listingController.getAllListings);

// POST create listing (with image upload)
router.post(
  "/listings",
  listingController.uploadMiddleware,
  listingController.createListing
);

// PUT update listing (with image upload)
router.put(
  "/listings/:id",
  listingController.uploadMiddleware,
  listingController.updateListing
);

// GET vendor listings
router.get("/listings/vendor/:id", listingController.getVendorListings);

// DELETE listing
router.delete("/listings/:id", listingController.deleteListing);

module.exports = router;
