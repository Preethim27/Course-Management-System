const Course = require("../models/Course");

const addCourse = async(req,res) => {
    try {
        const { courseName, description, trainer, duration, price, category, image } = req.body;
        
        if(!courseName || !description|| !trainer|| !duration|| !price|| !category|| !image) {
            return res.status(401).json({
                msg: "All fields are required"
            });
        }
        const course = Course.create({
            courseName, description, trainer, duration, price, category, image
        });

        res.status(201).json({
            success: true,
            msg: "Course added successfully",
            course: course
        });
    } catch(e) {
        console.log(e);
        res.status(500).json({
            success: false,
            msg: "Server error",
        })
    }
};

const getAllCourses = async(req,res) => {
    try {
        const courses = await Course.find()
        res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });
    } catch(err) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error"
        });
    }
}

const getCourseByID = async(req,res) => {
    try {
        const course = await Course.findById(req.params.id)
        if(!course) {
            return res.status(401).json({
                msg: "Course not found"
            });
        }
        res.status(200).json({
            success: true,
            course,
        });
    } catch(err) {
        return res.status(500).json({
            msg: "Server error"
        });
    }
}

const updateCourse = async(req,res) => {
    try {
        const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, {
            returnDocument: "after",
            runValidators: true
        });
        if(!updatedCourse) {
            return res.status(404).json({
                msg: "Course not found"
            });
        }
        res.status(200).json({
            success: true,
            msg: "Course updated successfully",
            updatedCourse,
        });
    } catch(err) {
        return res.status(500).json({
            msg: "Server error"
        });
    }
}

const deleteCourse = async(req,res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if(!course) {
            return res.status(401).json({
                success: false,
                msg: "Course not found"
            });
        }
        res.status(200).json({
            success: true,
            msg: "Course deleted successfully"
        });
    } catch(err) {
        res.status(500).json({
            success: false,
            msg: "Server error"
        });
    }
}

const searchCourse = async(req,res) => {
    try {
        const keyword = req.query.keyword;
        const courses = await Course.find({
            $or: [
                {courseName: {
                    $regex: keyword,
                    $options: "i",
                }},
                {trainer : {
                    $regex: keyword,
                    $options: "i"
                }},
                {category: {
                    $regex: keyword,
                    $options: "i"
                }}
            ]
        });
        if(courses.length == 0) {
            return res.status(404).json({
                success: false,
                msg: "No course found"
            })
        }
        res.status(200).json({
            success: true,
            totalCourses: courses.length,
            courses
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}

const filterCourses = async(req,res) => {
    try {
        const { category, trainer, price } = req.query;
        const filter = {}
        if(category) {
            filter.category = category;
        }
        if(trainer) {
            filter.trainer = trainer;
        }
        if(price) {
            filter.price = price;
        }

        const courses = await Course.find(filter)
        if(courses.length == 0) {
            return res.status(404).json({
                success: false,
                msg: "No course found"
            })
        }
        res.status(200).json({
            success: true,
            totalCourses: courses.length,
            courses
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}

module.exports = { addCourse, getAllCourses, getCourseByID, updateCourse, deleteCourse, searchCourse, filterCourses };