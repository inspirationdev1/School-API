const express = require("express");
const router = express.Router();
const authMiddleware = require("../auth/auth");
const {
  delete_accountlevel,
  delete_accountledger,
  delete_teacher,
  delete_parent,
  delete_student,
  delete_class,
  delete_section,
  delete_allmasters,
  delete_alltransactions,
} = require("../controller/delete.controller");
const multer = require("multer");

// store file temporarily
const upload = multer({ dest: "uploads/" });
router.post(
  "/delete_accountlevel",
  authMiddleware(["SCHOOL", "USER"]),
  delete_accountlevel,
);
router.post(
  "/delete_accountledger",
  authMiddleware(["SCHOOL", "USER"]),
  delete_accountledger,
);
router.post(
  "/delete_teacher",
  authMiddleware(["SCHOOL", "USER"]),
  delete_teacher,
);
router.post(
  "/delete_parent",
  authMiddleware(["SCHOOL", "USER"]),
  delete_parent,
);
router.post(
  "/delete_student",
  authMiddleware(["SCHOOL", "USER"]),
  delete_student,
);
router.post("/delete_class", authMiddleware(["SCHOOL", "USER"]), delete_class);
router.post(
  "/delete_section",
  authMiddleware(["SCHOOL", "USER"]),
  delete_section,
);
router.post(
  "/delete_allmasters",
  authMiddleware(["SCHOOL", "USER"]),
  delete_allmasters,
);
router.post(
  "/delete_alltransactions",
  authMiddleware(["SCHOOL", "USER"]),
  delete_alltransactions,
);

module.exports = router;
