const express = require("express");
const {
  getStudentWithQuery,
  loginStudent,
  updateStudentWithId,
  getStudentWithId,
  signOut,
  isStudentLoggedIn,
  getOwnDetails,
  registerStudent,
  deleteStudentWithId,
  admissionAttachmentWithId,
  deleteAdmissionAttachmentWithId,
  promoteStudents,
} = require("../controller/student.controller");
const authMiddleware = require("../auth/auth");
const router = express.Router();

router.post(
  "/register",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  registerStudent,
);
router.get(
  "/fetch-with-query",
  authMiddleware(["SCHOOL", "USER", "TEACHER", "STUDENT", "PARENT"]),
  getStudentWithQuery,
);
router.post("/login", loginStudent);
router.patch(
  "/update/:id",
  authMiddleware(["SCHOOL", "USER", "TEACHER"]),
  updateStudentWithId,
);
router.get("/fetch-own", authMiddleware(["STUDENT"]), getOwnDetails);
router.get(
  "/fetch-single/:id",
  authMiddleware(["STUDENT", "SCHOOL", "USER", "TEACHER"]),
  getStudentWithId,
);
router.delete(
  "/delete/:id",
  authMiddleware(["SCHOOL", "USER"]),
  deleteStudentWithId,
);
router.get("/sign-out", signOut);
router.get("/is-login", isStudentLoggedIn);
router.post(
  "/admission-attachment/:id",
  authMiddleware(["SCHOOL", "USER"]),
  admissionAttachmentWithId,
);
router.delete(
  "/delete-admission-attachment/:id",
  authMiddleware(["SCHOOL", "USER"]),
  deleteAdmissionAttachmentWithId,
);

router.post(
  "/promote-students",
  authMiddleware(["SCHOOL", "USER"]),
  promoteStudents,
);
module.exports = router;
