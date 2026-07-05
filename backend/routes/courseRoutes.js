const express = require("express")
const authMiddleware = require("../middleware/authMiddleware")
const { addCourse, getAllCourses, getCourseByID, updateCourse, deleteCourse, searchCourse, filterCourses } = require("../controllers/courseController")
const adminMiddleware = require("../middleware/adminMiddleware")

const router = express.Router()

router.post("/", authMiddleware, adminMiddleware, addCourse)

router.get("/",getAllCourses)

router.get("/search", searchCourse)

router.get("/filter", filterCourses)

router.get("/:id", getCourseByID)

router.patch("/:id", authMiddleware, adminMiddleware, updateCourse)

router.delete("/:id", authMiddleware, adminMiddleware, deleteCourse)


module.exports = router;