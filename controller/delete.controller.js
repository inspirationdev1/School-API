require("dotenv").config();

const XLSX = require("xlsx");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWTSECRET;

const Accountlevel = require("../model/accountlevel.model");
const Accountledger = require("../model/accountledger.model");
const Teacher = require("../model/teacher.model");
const Parent = require("../model/parent.model");
const Student = require("../model/student.model");

const Class = require("../model/class.model");
const Classsubject = require("../model/classsubject.model");
const Section = require("../model/section.model");
const Generalmaster = require("../model/generalmaster.model");
const Employee = require("../model/employee.model");

const Attendance = require("../model/attendance.model");
const Bonafidecertificate = require("../model/bonafidecertificate.model");
const Castecertificate = require("../model/castecertificate.model");
const Examination = require("../model/examination.model");
const Expensedetail = require("../model/expensedetail.model");
const Expense = require("../model/expense.model");
const Feestructure = require("../model/feestructure.model");
const Marksheetdetail = require("../model/marksheetdetail.model");
const Marksheet = require("../model/marksheet.model");
const Notice = require("../model/notice.model");
const Paymentdetail = require("../model/paymentdetail.model");
const Payment = require("../model/payment.model");
const Period = require("../model/period.model");
const Questionpaper = require("../model/questionpaper.model");
const Receiptdetail = require("../model/receiptdetail.model");
const Receipt = require("../model/receipt.model");
const Salesinvoicedetail = require("../model/salesinvoicedetail.model");
const Salesinvoice = require("../model/salesinvoice.model");
const Transfercertificate = require("../model/transfercertificate.model");

module.exports = {
  delete_accountlevel: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Accountlevel.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All Account Levels deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_accountledger: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Accountledger.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All Account Ledgers deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_teacher: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Teacher.deleteMany({
        school: schoolId,
      });
      const result_Employe = await Employee.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All teachers deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_parent: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Parent.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All parents deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_student: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Student.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All students deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_class: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Class.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All classes deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_section: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result = await Section.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All sections deleted successfully",
        deletedCount: result.deletedCount,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_allmasters: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result_Section = await Section.deleteMany({
        school: schoolId,
      });

      const result_Teacher = await Teacher.deleteMany({
        school: schoolId,
      });

      const result_Employee = await Employee.deleteMany({
        school: schoolId,
      });

      const result_Accountlevel = await Accountlevel.deleteMany({
        school: schoolId,
      });

      const result_Accountledger = await Accountledger.deleteMany({
        school: schoolId,
      });

      const result_Parent = await Parent.deleteMany({
        school: schoolId,
      });

      const result_Student = await Student.deleteMany({
        school: schoolId,
      });

      const result_Class = await Class.deleteMany({
        school: schoolId,
      });

      const result_Classsubject = await Classsubject.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All Masters deleted successfully",
        deletedCount: 0,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
  delete_alltransactions: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const result_Attendance = await Attendance.deleteMany({
        school: schoolId,
      });

      const result_Bonafidecertificate = await Bonafidecertificate.deleteMany({
        school: schoolId,
      });

      const result_Castecertificate = await Castecertificate.deleteMany({
        school: schoolId,
      });

      const result_Examination = await Examination.deleteMany({
        school: schoolId,
      });

      const result_Expensedetail = await Expensedetail.deleteMany({
        school: schoolId,
      });

      const result_Expense = await Expense.deleteMany({
        school: schoolId,
      });

      const result_Feestructure = await Feestructure.deleteMany({
        school: schoolId,
      });

      const result_Marksheetdetail = await Marksheetdetail.deleteMany({
        school: schoolId,
      });

      const result_Marksheet = await Marksheet.deleteMany({
        school: schoolId,
      });

      const result_Notice = await Notice.deleteMany({
        school: schoolId,
      });
      const result_Paymentdetail = await Paymentdetail.deleteMany({
        school: schoolId,
      });
      const result_Payment = await Payment.deleteMany({
        school: schoolId,
      });
      const result_Period = await Period.deleteMany({
        school: schoolId,
      });
      const result_Questionpaper = await Questionpaper.deleteMany({
        school: schoolId,
      });
      const result_Receiptdetail = await Receiptdetail.deleteMany({
        school: schoolId,
      });
      const result_Receipt = await Receipt.deleteMany({
        school: schoolId,
      });
      const result_Salesinvoicedetail = await Salesinvoicedetail.deleteMany({
        school: schoolId,
      });
      const result_Salesinvoice = await Salesinvoice.deleteMany({
        school: schoolId,
      });
      const result_Transfercertificate = await Transfercertificate.deleteMany({
        school: schoolId,
      });

      return res.status(200).json({
        success: true,
        message: "All Transactions deleted successfully",
        deletedCount: 0,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },
};
