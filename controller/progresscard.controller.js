require("dotenv").config();
const mongoose = require("mongoose");

const Progresscard = require("../model/progresscard.model");

module.exports = {
  getAllProgresscards: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const allProgresscard = await Progresscard.find({ school: schoolId })
        .populate("examination")
        .populate("class")
        .populate("section")
        .populate("student");
      res.status(200).json({
        success: true,
        message: "Success in fetching all  Progresscard",
        data: allProgresscard,
      });
    } catch (error) {
      console.log("Error in getAllProgresscard", error);
      res.status(500).json({
        success: false,
        message: "Server Error in Getting All Progresscard. Try later",
      });
    }
  },
  createProgresscard: (req, res) => {
    const schoolId = req.user.schoolId;
    const newProgresscard = new Progresscard({ ...req.body, school: schoolId });
    newProgresscard
      .save()
      .then((savedData) => {
        console.log("Date saved", savedData);
        res.status(200).json({
          success: true,
          data: savedData,
          message: "Progresscard is Created Successfully.",
        });
      })
      .catch((e) => {
        console.log("ERRORO in Register", e);
        res.status(500).json({ success: false, message: e.message });
      });
  },
  getProgresscardWithId: async (req, res) => {
    const id = req.params.id;
    const schoolId = req.user.schoolId;
    Progresscard.findOne({ _id: id, school: schoolId })
      .populate("examination")
      .populate("class")
      .populate("section")
      .populate("student")
      .then((resp) => {
        if (resp) {
          res.status(200).json({ success: true, data: resp });
        } else {
          res.status(500).json({
            success: false,
            message: "Progresscard data not Available",
          });
        }
      })
      .catch((e) => {
        console.log("Error in getProgresscardWithId", e);
        res.status(500).json({
          success: false,
          message: "Error in getting  Progresscard Data",
        });
      });
  },

  updateProgresscardWithId: async (req, res) => {
    // Not providing the  schoolId as progresscard Id will be unique.
    try {
      let id = req.params.id;
      console.log(req.body);
      await Progresscard.findOneAndUpdate(
        { _id: id },
        { $set: { ...req.body } },
      );
      const ProgresscardAfterUpdate = await Progresscard.findOne({ _id: id })
        .populate("examination")
        .populate("class")
        .populate("section")
        .populate("student");
      res.status(200).json({
        success: true,
        message: "Progresscard Updated",
        data: ProgresscardAfterUpdate,
      });
    } catch (error) {
      console.log("Error in updateProgresscardWithId", error);
      res.status(500).json({
        success: false,
        message: "Server Error in Update Progresscard. Try later",
      });
    }
  },
  deleteProgresscardWithId: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      let id = req.params.id;

      await Progresscard.findOneAndDelete({ _id: id, school: schoolId });
      const ProgresscardAfterDelete = await Progresscard.findOne({ _id: id })
        .populate("class")
        .populate("section")
        .populate("student");
      res.status(200).json({
        success: true,
        message: "Progresscard Deleted.",
        data: ProgresscardAfterDelete,
      });
    } catch (error) {
      console.log("Error in updateProgresscardWithId", error);
      res.status(500).json({
        success: false,
        message: "Server Error in Deleting Progresscard. Try later",
      });
    }
  },
  getProgresscardPrint: async (req, res) => {
    try {
      const id = req.params.id;
      const schoolId = req.user.schoolId;

      const result = await Progresscard.aggregate([
        {
          $match: {
            _id: new mongoose.Types.ObjectId(id),
            school: new mongoose.Types.ObjectId(schoolId),
          },
        },
        // 🔹 Populate school
        {
          $lookup: {
            from: "schools", // collection name
            localField: "school",
            foreignField: "_id",
            as: "school",
          },
        },
        {
          $unwind: "$school", // convert array → object
        },
        // 🔹 Populate class
        {
          $lookup: {
            from: "classes", // collection name
            localField: "class", // field in salesinvoice
            foreignField: "_id", // field in classes
            as: "class",
          },
        },
        {
          $unwind: {
            path: "$class",
            preserveNullAndEmptyArrays: true,
          },
        },

        // 🔹 Populate examination
        {
          $lookup: {
            from: "examinations", // collection name
            localField: "examination", // field in examination
            foreignField: "_id", // field in examinations
            as: "examination",
          },
        },
        {
          $unwind: {
            path: "$examination",
            preserveNullAndEmptyArrays: true,
          },
        },

        // 🔹 Populate Section
        {
          $lookup: {
            from: "sections",
            localField: "section",
            foreignField: "_id",
            as: "section",
          },
        },
        {
          $unwind: {
            path: "$section",
            preserveNullAndEmptyArrays: true,
          },
        },
        // 🔹 Populate Student
        {
          $lookup: {
            from: "students",
            localField: "student",
            foreignField: "_id",
            as: "student",
          },
        },
        {
          $unwind: {
            path: "$student",
            preserveNullAndEmptyArrays: true,
          },
        },
      ]);

      if (!result.length) {
        return res.status(404).json({
          success: false,
          message: "Progresscard not found",
        });
      }

      res.status(200).json({
        success: true,
        data: result[0], // contains invoice + invoiceDetails[]
      });
    } catch (e) {
      console.error("Error in getProgresscardPrint", e);
      res.status(500).json({
        success: false,
        message: "Error fetching getProgresscardPrint",
      });
    }
  },
};
