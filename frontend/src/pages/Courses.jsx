import React, { useEffect, useState } from "react";
import api from "../services/api";
import CourseCard from "../components/CourseCard";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [keyword, setkeyword] = useState("");

  const search = async () => {
    if (keyword.trim() === "") {
      fetchCourses();
      return;
    }
    try {
      const response = await api.get(`/course/search?keyword=${keyword}`);
      setCourses(response.data.courses);
    } catch (err) {
      console.log(err);
    }
  };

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

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">All Courses</h2>
      <div className="row justify-content-center mb-4">
        <div className="col-md-6 d-flex">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Search course"
        value={keyword}
        onChange={(e) => setkeyword(e.target.value)}
      />
      <button className="btn btn-primary" onClick={search}>Search</button>
      </div>
      </div>
      {courses.length === 0 ? (
        <h2 className="text-center">Courses loading..</h2>
      ) : (
        <div className="row">
          {courses.map((course) => (
            <div className="col-lg-4 col-md-6 mb-4" key={course._id}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;
