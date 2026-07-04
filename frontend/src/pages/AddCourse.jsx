import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/courseApi";
import { toast } from "react-toastify";

function AddCourse({ addNotification }) {
  const navigate = useNavigate();
  const [course, setCourse] = useState({
    title: "",
    category: "Frontend",
    instructor: "",
    duration: "",
    lessons: "",
    description: "",
    students: 0
  });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!course.title || !course.instructor || !course.duration || !course.lessons || !course.description) {
      toast.error("Please fill in all fields.");
      return;
    }
    
    try {
      await API.post("/courses", {
        ...course,
        lessons: Number(course.lessons),
        students: Number(course.students) || 0
      });
      toast.success("Course added successfully!");
      if (addNotification) {
        addNotification(`New course "${course.title}" was published by ${course.instructor || "Staff"}.`);
      }
      navigate("/");
    } catch (error) {
      toast.error("Failed to add course.");
    }
  }

  return (
    <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="page-header">
        <h1>Add New Course</h1>
        <p>Fill out the details below to create a new learning program on SkillHub.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="course-title">Course Title</label>
          <input
            id="course-title"
            type="text"
            placeholder="e.g., Advanced React Patterns"
            value={course.title}
            onChange={(e) => setCourse({ ...course, title: e.target.value })}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="course-category">Category</label>
            <select
              id="course-category"
              value={course.category}
              onChange={(e) => setCourse({ ...course, category: e.target.value })}
            >
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Database">Database</option>
              <option value="Cloud">Cloud</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="course-instructor">Instructor Name</label>
            <input
              id="course-instructor"
              type="text"
              placeholder="e.g., Dinesh Kumar"
              value={course.instructor}
              onChange={(e) => setCourse({ ...course, instructor: e.target.value })}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="course-duration">Duration</label>
            <input
              id="course-duration"
              type="text"
              placeholder="e.g., 8 Weeks"
              value={course.duration}
              onChange={(e) => setCourse({ ...course, duration: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="course-lessons">Total Lessons</label>
            <input
              id="course-lessons"
              type="number"
              min="1"
              placeholder="e.g., 45"
              value={course.lessons}
              onChange={(e) => setCourse({ ...course, lessons: e.target.value })}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="course-students">Initial Students</label>
            <input
              id="course-students"
              type="number"
              min="0"
              placeholder="e.g., 120"
              value={course.students || ""}
              onChange={(e) => setCourse({ ...course, students: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="course-description">Overview / Description</label>
          <textarea
            id="course-description"
            rows="5"
            placeholder="Provide a detailed description of what students will learn in this course..."
            value={course.description}
            onChange={(e) => setCourse({ ...course, description: e.target.value })}
          />
        </div>

        <button type="submit" className="btn-submit">
          Publish Course
        </button>
      </form>
    </div>
  );
}

export default AddCourse;
