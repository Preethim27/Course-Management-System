const { getDashboard, getAllStudents } = require("../controllers/adminController");
const { getAllEnrollments } = require("../controllers/enrollmentController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

const express = require("express")

const router = express.Router();

router.get("/dashboard", authMiddleware, adminMiddleware, getDashboard)
router.get("/students", authMiddleware, adminMiddleware, getAllStudents)

router.get("/enrollments", authMiddleware, adminMiddleware, getAllEnrollments)

module.exports = router