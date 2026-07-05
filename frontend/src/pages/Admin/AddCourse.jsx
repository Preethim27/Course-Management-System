import React, { useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddCourse = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    courseName: "",
    trainer: "",
    duration: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/course", formData);

      toast.success(response.data.msg);
      navigate("/admin/courses");
    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to add course");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "700px" }}>
        <div className="card-header bg-primary text-white text-center">
          <h3>Add New Course</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Course Name</label>
              <input
                type="text"
                className="form-control"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                placeholder="Enter Course Name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Trainer</label>
              <input
                type="text"
                className="form-control"
                name="trainer"
                value={formData.trainer}
                onChange={handleChange}
                placeholder="Enter Trainer Name"
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Duration</label>
                <input
                  type="text"
                  className="form-control"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Eg: 3 Months"
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-control"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Frontend"
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Price (₹)</label>
              <input
                type="number"
                className="form-control"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter Course Price"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="4"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter Course Description"
                required
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="form-label">Image URL</label>
              <input
                type="text"
                className="form-control"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Paste Image URL"
                required
              />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-success btn-lg">
                Add Course
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;
