import React, { useEffect, useState } from "react";
import api from "../services/api";

const MyCourses = () => {
  const [enrollments, setEnrollments] = useState([]);

  const fetchMyCourses = async () => {
    try {
      const response = await api.get("/enrollment/mycourses");
      setEnrollments(response.data.enrollments);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMyCourses();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">My Courses</h2>

      {enrollments.length === 0 ? (
        <div className="alert alert-info text-center">No Courses Enrolled</div>
      ) : (
        <div className="row">
          {enrollments.map((e) => (
            <div className="col-md-4 mb-4" key={e._id}>
              <div className="card h-100 shadow">
                <img
                  src={e.course.image}
                  className="card-img-top"
                  alt={e.course.courseName}
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5 className="card-title">{e.course.courseName}</h5>

                  <p className="card-text">
                    <strong>Trainer:</strong> {e.course.trainer}
                  </p>

                  <p className="card-text">
                    <strong>Category:</strong> {e.course.category}
                  </p>

                  <p className="card-text">
                    <strong>Duration:</strong> {e.course.duration}
                  </p>

                  <p className="card-text">
                    <strong>Price:</strong>{" "}
                    <span className="text-success fw-bold">
                      ₹{e.course.price}
                    </span>
                  </p>
                </div>

                <div className="card-footer bg-white">
                  <span className="badge bg-success">Enrolled</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
