import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [stats, setStats] = useState({});

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/admin/dashboard");
      setStats(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-5">Admin Dashboard</h2>

      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card text-white bg-primary shadow h-100">
            <div className="card-body text-center">
              <h5>Total Courses</h5>
              <h1>{stats.dashboard?.totalCourses}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card text-white bg-success shadow h-100">
            <div className="card-body text-center">
              <h5>Total Students</h5>
              <h1>{stats.dashboard?.totalStudents}</h1>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card text-white bg-danger shadow h-100">
            <div className="card-body text-center">
              <h5>Total Enrollments</h5>
              <h1>{stats.dashboard?.totalEnrollments}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow mt-4">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">Admin Actions</h4>
        </div>

        <div className="card-body d-grid gap-3">
          <Link to="/admin/students" className="btn btn-primary">
            👨‍🎓 View Students
          </Link>

          <Link to="/admin/enrollments" className="btn btn-success">
            📚 View Enrollments
          </Link>

          <Link to="/admin/courses" className="btn btn-warning">
            📝 Manage Courses
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
