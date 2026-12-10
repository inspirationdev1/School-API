const express = require("express");
const router = express.Router();
const authMiddleware = require("../auth/auth");
const {
  printFeeInvoice,
  printExpense,
  printReceipt,
  printJournalvoucher,
  printPurchaseInvoice,
  printOpeningStock,
  printStockIssue,
} = require("../controller/printreports.controller");

router.post(
  "/print-feeinvoice",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printFeeInvoice,
);
router.post(
  "/print-expense",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printExpense,
);
router.post(
  "/print-receipt",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printReceipt,
);

router.post(
  "/print-journalvoucher",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printJournalvoucher,
);

router.post(
  "/print-purchaseinvoice",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printPurchaseInvoice,
);

router.post(
  "/print-openingstock",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printOpeningStock,
);

router.post(
  "/print-stockissue",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  printStockIssue,
);

module.exports = router;
