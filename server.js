require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const { connectRedis } = require("./config/redis.js");

// ROUTERS
const schoolRouter = require("./router/school.router");
const studentRouter = require("./router/student.router");
const classRouter = require("./router/class.router");
const subjectRouter = require("./router/subject.router");
const sectionRouter = require("./router/section.router");
const departmentRouter = require("./router/department.router");
const feestypeRouter = require("./router/feestype.router");
const gradeRouter = require("./router/grade.router");
const taxrateRouter = require("./router/taxrate.router");
const workindaysRouter = require("./router/workingdays.router");
const classsubjectRouter = require("./router/classsubject.router");

const accountlevelRouter = require("./router/accountlevel.router");
const accountledgerRouter = require("./router/accountledger.router");
const accountsetupRouter = require("./router/accountsetup.router");
const bonafidecertificateRouter = require("./router/bonafidecertificate.router");
const transfercertificateRouter = require("./router/transfercertificate.router");
const castecertificateRouter = require("./router/castecertificate.router");
const progresscardRouter = require("./router/progresscard.router");

const enquiryRouter = require("./router/enquiry.router");

const attendeeRouter = require("./router/attendee.router");

const uploadRouter = require("./router/upload.router");
const deleteRouter = require("./router/delete.router");
const whatsappRouter = require("./router/whatsapp.router");

const appsettingRouter = require("./router/appsetting.router");
const examtypeRouter = require("./router/examtype.router");
const generalmasterRouter = require("./router/generalmaster.router");
const menuRouter = require("./router/menu.router");
const roleRouter = require("./router/role.router");
const screenRouter = require("./router/screen.router");
const numberseqRouter = require("./router/numberseq.router");

const feestructureRouter = require("./router/feestructure.router");
const salesinvoiceRouter = require("./router/salesinvoice.router");
const marksheetRouter = require("./router/marksheet.router");
const receiptRouter = require("./router/receipt.router");
const razorpayRouter = require("./router/razorpay.router");
const teacherRouter = require("./router/teacher.router");
const employeeRouter = require("./router/employee.router");
const parentRouter = require("./router/parent.router");
const userRouter = require("./router/user.router");
const examRouter = require("./router/examination.router");
const questionpaperRouter = require("./router/questionpaper.router");
const attendanceRoutes = require("./router/attendance.router");
const periodRouter = require("./router/period.router");
const noticeRoutes = require("./router/notice.router");

const expensetypeRouter = require("./router/expensetype.router");
const expenseRouter = require("./router/expense.router");
const paymentRouter = require("./router/payment.router");
const journalvoucherRouter = require("./router/journalvoucher.router");

const schoolreportsRouter = require("./router/schoolreports.router");
const printreportsRouter = require("./router/printreports.router");
const financereportsRouter = require("./router/financereports.router");

//***Inventory Module */
const itemtypeRouter = require("./router/itemtype.router.js");
const itemgroupRouter = require("./router/itemgroup.router.js");
const itemRouter = require("./router/item.router.js");
const supplierRouter = require("./router/supplier.router.js");
const purchaseinvoiceRouter = require("./router/purchaseinvoice.router.js");
const openingstockRouter = require("./router/openingstock.router.js");
const stockissueRouter = require("./router/stockissue.router.js");
const warehouseRouter = require("./router/warehouse.router.js");
const geolocationRouter = require("./router/geolocation.router");

//******* */

const authMiddleware = require("./auth/auth");
const { authCheck } = require("./controller/auth.controller");

const app = express();

// middleware
const corsOptions = { exposedHeaders: "Authorization" };
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

console.log(process.env.MONGO_URL);

// MONGODB CONNECTION
// mongoose.connect(`mongodb://localhost:27017/school_management`).then(db=>{
//     console.log("MongoDb is Connected Successfully.")
// }).catch(e=>{
//     console.log("MongoDb Error",e)
// })
mongoose
  .connect(process.env.MONGO_URL)
  .then((db) => {
    console.log("MongoDb is Connected Successfully.");
  })
  .catch((e) => {
    console.log("MongoDb Error", e);
  });

app.use("/api/school", schoolRouter);
app.use("/api/student", studentRouter);
app.use("/api/teacher", teacherRouter);
app.use("/api/employee", employeeRouter);
app.use("/api/parent", parentRouter);
app.use("/api/user", userRouter);
app.use("/api/class", classRouter);
app.use("/api/subject", subjectRouter);
app.use("/api/section", sectionRouter);
app.use("/api/department", departmentRouter);
app.use("/api/feestype", feestypeRouter);
app.use("/api/accountlevel", accountlevelRouter);
app.use("/api/accountledger", accountledgerRouter);
app.use("/api/accountsetup", accountsetupRouter);

app.use("/api/bonafidecertificate", bonafidecertificateRouter);
app.use("/api/transfercertificate", transfercertificateRouter);
app.use("/api/castecertificate", castecertificateRouter);
app.use("/api/enquiry", enquiryRouter);
app.use("/api/progresscard", progresscardRouter);

app.use("/api/attendee", attendeeRouter);

app.use("/api/appsetting", appsettingRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/delete", deleteRouter);
app.use("/api/whatsapp", whatsappRouter);

app.use("/api/grade", gradeRouter);
app.use("/api/taxrate", taxrateRouter);

app.use("/api/workingdays", workindaysRouter);
app.use("/api/classsubject", classsubjectRouter);

app.use("/api/examtype", examtypeRouter);
app.use("/api/generalmaster", generalmasterRouter);

app.use("/api/menu", menuRouter);
app.use("/api/role", roleRouter);
app.use("/api/screen", screenRouter);
app.use("/api/numberseq", numberseqRouter);

app.use("/api/feestructure", feestructureRouter);
app.use("/api/salesinvoice", salesinvoiceRouter);
app.use("/api/marksheet", marksheetRouter);
app.use("/api/receipt", receiptRouter);
app.use("/api/razorpay", razorpayRouter);

app.use("/api/examination", examRouter);
app.use("/api/questionpaper", questionpaperRouter);

app.use("/api/attendance", attendanceRoutes);
app.use("/api/period", periodRouter);
app.use("/api/notices", noticeRoutes);

app.use("/api/expensetype", expensetypeRouter);
app.use("/api/expense", expenseRouter);
app.use("/api/payment", paymentRouter);
app.use("/api/journalvoucher", journalvoucherRouter);

app.use("/api/schoolreports", schoolreportsRouter);
app.use("/api/printreports", printreportsRouter);
app.use("/api/financereports", financereportsRouter);

//****Inventory Module */
app.use("/api/itemtype", itemtypeRouter);
app.use("/api/itemgroup", itemgroupRouter);
app.use("/api/item", itemRouter);
app.use("/api/supplier", supplierRouter);
app.use("/api/purchaseinvoice", purchaseinvoiceRouter);
app.use("/api/openingstock", openingstockRouter);
app.use("/api/stockissue", stockissueRouter);
app.use("/api/geolocation", geolocationRouter);
app.use("/api/warehouse", warehouseRouter);
//******* */

app.get("/api/auth/check", authCheck);

// app.get("/", (req, res) => {
//   res.send("School API is running 🚀");
// });

const PORT = process.env.PORT || 5001;
const INSTANCE = process.env.INSTANCE || "API-1";
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "School API is running",
    instance: INSTANCE,
    port: PORT,
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    instance: INSTANCE,
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`${INSTANCE} running on port ${PORT}`);
});

const redisEnabled = process.env.REDIS_ENABLED === "true";

const startServer = async () => {
  try {
    // Try Redis once
    await connectRedis();
  } catch (error) {
    console.error("Server startup error:", error);
  }
};

if (redisEnabled) {
  startServer();
}
