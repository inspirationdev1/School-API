const mongoose = require("mongoose");

const progresscardSchema = new mongoose.Schema({
  school: { type: mongoose.Schema.ObjectId, ref: "School" },
  progresscard_name: {
    type: String,
    required: true,
  },
  progresscard_code: {
    type: String,
    required: true,
  },
  docDate: { type: Date, required: true },
  docTime: { type: Date, required: true },
  class: { type: mongoose.Schema.ObjectId, ref: "Class", required: true },
  section: { type: mongoose.Schema.ObjectId, ref: "Section", required: true },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  examination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Examination",
    required: true,
  },
  remarks: { type: String, default: "" },
  year: { type: Number, default: new Date().getFullYear() },
  status: { type: String, default: "valid" },
  createdAt: { type: Date, default: new Date() },
});

// ✅ Compound unique index
progresscardSchema.index(
  { school: 1, class: 1, section: 1, student: 1, examination: 1 },
  { unique: true },
);
module.exports = mongoose.model("Progresscard", progresscardSchema);
