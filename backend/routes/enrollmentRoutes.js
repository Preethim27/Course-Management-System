const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {enrollCourse, getMyCourses} = require("../controllers/enrollmentController");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express();

router.post("/:courseId", authMiddleware, enrollCourse)

router.get("/myCourses", authMiddleware, getMyCourses)

module.exports = router;