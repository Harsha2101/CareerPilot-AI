const Resume = require("../models/Resume");

const saveResume = async (req, res) => {
  try {
    const resume = await Resume.create(req.body);

    res.status(201).json({
      message: "Resume saved successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find();

    res.json(resumes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveResume,
  getResumes,
};