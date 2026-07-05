    const Course = require("../models/Course");
    const Enrollment = require("../models/Enrollment");
    const User = require("../models/User");

    const getDashboard = async(req,res) => {
        try {
            const totalStudents = await User.countDocuments({
                role: "student"
            });
            const totalAdmins = await User.countDocuments({
                role: "admin"
            });
            const totalCourses = await Course.countDocuments();
            const totalEnrollments = await Enrollment.countDocuments();
            res.status(200).json({
                success: true,
                dashboard: {
                    totalStudents,
                    totalAdmins,
                    totalCourses,
                    totalEnrollments,
                }
            });
        } catch(err) {
            console.log(err)
            res.status(500).json({
                msg: "Server error"
            })
        }
    };

    const getAllStudents = async(req,res) => {
        try {
            const students = await User.find({ role: "student" });
            res.status(200).json({
                success: true,
                count: students.length,
                students,
            });
        } catch(err) {
            res.status(500).json({
                success: false,
                msg: err.message
            });
        }
    }

    module.exports = {getDashboard, getAllStudents};