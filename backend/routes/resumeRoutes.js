const express = require("express");
const router = express.Router();

const {
  saveResume,
  getResumes,
} = require("../controllers/resumeController");

router.post("/save", saveResume);
router.get("/all", getResumes);

module.exports = router;