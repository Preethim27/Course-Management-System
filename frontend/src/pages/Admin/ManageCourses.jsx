import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const response = await api.get("/course");
      setCourses(response.data.courses);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const deleteCourse = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/course/${id}`);
      toast.success("Course deleted successfully");

      setCourses(courses.filter((course) => course._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.msg || "Delete failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Courses</h2>

        <Link to="/admin/addCourse" className="btn btn-success">
          + Add New Course
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="alert alert-warning text-center">
          No Courses Available
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover shadow">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Course</th>
                <th>Trainer</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {courses.map((course, index) => (
                <tr key={course._id}>
                  <td>{index + 1}</td>

                  <td>
                    <img
                      src={course.image}
                      alt={course.courseName}
                      style={{
                        width: "80px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  </td>

                  <td>{course.courseName}</td>

                  <td>{course.trainer}</td>

                  <td>
                    <span className="badge bg-primary">{course.category}</span>
                  </td>

                  <td className="fw-bold text-success">₹{course.price}</td>

                  <td>
                    <Link
                      to={`/admin/editCourse/${course._id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteCourse(course._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageCourses;
