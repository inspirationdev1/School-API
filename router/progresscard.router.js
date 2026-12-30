const express = require("express");
const router = express.Router();
const authMiddleware = require("../auth/auth");
const {
  createProgresscard,
  getAllProgresscards,
  getProgresscardWithId,
  updateProgresscardWithId,
  deleteProgresscardWithId,
  getProgresscardPrint,
} = require("../controller/progresscard.controller");

router.post(
  "/create",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  createProgresscard,
);
router.get(
  "/fetch-all",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  getAllProgresscards,
);
router.get(
  "/fetch-single/:id",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  getProgresscardWithId,
);
router.patch(
  "/update/:id",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  updateProgresscardWithId,
);
router.delete(
  "/delete/:id",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  deleteProgresscardWithId,
);
router.get(
  "/fetch-print/:id",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  getProgresscardPrint,
);
module.exports = router;
