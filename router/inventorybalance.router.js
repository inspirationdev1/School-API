const express = require("express");
const router = express.Router();

const authMiddleware = require("../auth/auth");

const {
  createItem,
  getAllItem,
  getItemWithQuery,
  getItemWithId,
  updateItemWithId,
  deleteItemWithId,
} = require("../controller/item.controller");

// =====================================
// WAREHOUSE ROUTES
// =====================================

// CREATE WAREHOUSE
router.post("/create", authMiddleware(["SCHOOL", "USER"]), createItem);

// FETCH ALL WAREHOUSES
router.get("/fetch-all", authMiddleware(["SCHOOL", "USER"]), getAllItem);

// FETCH WAREHOUSES WITH SEARCH / QUERY
router.get(
  "/fetch-with-query",
  authMiddleware(["SCHOOL", "USER"]),
  getItemWithQuery,
);

// FETCH SINGLE WAREHOUSE
router.get(
  "/fetch-single/:id",
  authMiddleware(["SCHOOL", "USER"]),
  getItemWithId,
);

// UPDATE WAREHOUSE
router.patch(
  "/update/:id",
  authMiddleware(["SCHOOL", "USER"]),
  updateItemWithId,
);

// DELETE WAREHOUSE
router.delete(
  "/delete/:id",
  authMiddleware(["SCHOOL", "USER"]),
  deleteItemWithId,
);

module.exports = router;
