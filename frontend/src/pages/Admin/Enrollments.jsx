import React, { useEffect, useState } from "react";
import api from "../../services/api";

const Enrollments = () => {
  const [enrollments, setEnrollments] = useState([]);

  const fetchEnrollments = async () => {
    try {
      const response = await api.get("/admin/enrollments");
      setEnrollments(response.data.enrollments);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">All Enrollments</h2>

      {enrollments.length === 0 ? (
        <div className="alert alert-warning text-center">
          No Enrollments Found
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover shadow">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Email</th>
                <th>Course</th>
                <th>Trainer</th>
                <th>Category</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              {enrollments.map((e, index) => (
                <tr key={e._id}>
                  <td>{index + 1}</td>
                  <td>{e.student.name}</td>
                  <td>{e.student.email}</td>
                  <td>{e.course.courseName}</td>
                  <td>{e.course.trainer}</td>
                  <td>
                    <span className="badge bg-info text-dark">
                      {e.course.category}
                    </span>
                  </td>
                  <td className="fw-bold text-success">₹{e.course.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Enrollments;
