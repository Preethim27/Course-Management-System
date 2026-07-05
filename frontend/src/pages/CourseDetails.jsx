import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const CourseDetails = () => {
  const { user } = useAuth();
  const { id } = useParams();

  const [course, setCourse] = useState(null);

  const fetchCourse = async () => {
    try {
      const response = await api.get(`/course/${id}`);
      setCourse(response.data.course);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    try {
      const response = await api.post(`/enrollment/${course._id}`);
      toast.success(response.data.msg);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Enrollment Failed");
    }
  };

  if (!course) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0">
        <div className="row g-0">
          <div className="col-md-5">
            <img
              src={course.image}
              alt={course.courseName}
              className="img-fluid rounded-start"
              style={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div className="col-md-7">
            <div className="card-body">
              <h2 className="card-title mb-3">{course.courseName}</h2>

              <p className="mb-2">
                <strong>Trainer:</strong> {course.trainer}
              </p>

              <p className="mb-2">
                <strong>Category:</strong> {course.category}
              </p>

              <p className="mb-2">
                <strong>Duration:</strong> {course.duration}
              </p>

              <p className="mb-2">
                <strong>Price:</strong>
                <span className="text-success fw-bold"> ₹{course.price}</span>
              </p>

              <hr />

              <h5>Description</h5>

              <p className="text-muted">{course.description}</p>

              {user?.role === "student" && (
                <button className="btn btn-success mt-3" onClick={handleEnroll}>
                  Enroll Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
