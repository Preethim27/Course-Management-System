import React from "react";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  return (
    <div className="card shadow-sm h-100">

      <img
        src={course.image}
        className="card-img-top"
        alt={course.courseName}
        style={{ height: "220px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">

        <h4 className="card-title">{course.courseName}</h4>

        <p className="mb-2">
          <strong>Trainer:</strong> {course.trainer}
        </p>

        <p className="mb-2">
          <strong>Category:</strong> {course.category}
        </p>

        <p className="mb-3">
          <strong>Price:</strong> ₹{course.price}
        </p>

        <Link
          to={`/course/${course._id}`}
          className="btn btn-primary mt-auto"
        >
          View Details
        </Link>

      </div>
    </div>
  );
};

export default CourseCard;