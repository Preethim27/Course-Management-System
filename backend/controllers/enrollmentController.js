const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

const enrollCourse = async(req,res) => {
    try {
        const studentId = req.user.id;
        const courseId = req.params.courseId;

        const course = await Course.findById(courseId);
        if(!course) {
            return res.status(401).json({
                success: false,
                msg: "Course not found"
            });
        }
        const existingEnrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId,
        });
        if(existingEnrollment) {
            return res.status(400).json({
                success: false,
                msg: "Course already enrolled"
            });
        }

        const enrollment = await Enrollment.create({
            student: studentId,
            course: courseId,
        });
        res.status(201).json({
        success: true,
        msg: "Enrollment Successful",
        enrollment,
        });
    } catch(err) {
        res.status(500).json({
            msg: "Server error"
        })
    }
}

const getMyCourses = async(req,res) => {
    try{
        const studentId = req.user.id;
        const enrollments = await Enrollment.find({
            student: studentId,
        }).populate("course");

        res.status(200).json({
            success: true,
            totalCourses: enrollments.length,
            enrollments,
        });
    } catch(err) {
        res.status(500).json({
            success: false,
            msg: "Server error"
        })
    }
}

const getAllEnrollments = async(req,res) => {
    try {
        const enrollments = await Enrollment.find().populate("student", "name email").populate("course", "courseName trainer duration price")
        res.status(200).json({
            success: true,
            totalEnrollments: enrollments.length,
            enrollments,
        });
    } catch(err) {
        console.log(err);
        res.status(500).json({
            success: false,
            msg: "Server Error",
        });
    }
}

module.exports = { enrollCourse, getMyCourses, getAllEnrollments };