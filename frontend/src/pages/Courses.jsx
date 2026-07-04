import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/courseApi";
import { toast } from "react-toastify";
import { FaTrash, FaPlus, FaUsers } from "react-icons/fa";

function Courses({ addNotification }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses();
  }, []);

  async function getCourses() {
    try {
      const response = await API.get("/courses");
      setCourses(response.data);
    } catch (error) {
      toast.error("Failed to load courses.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Are you sure you want to delete the course "${title}"?`)) {
      return;
    }
    
    try {
      await API.delete(`/courses/${id}`);
      toast.success("Course deleted successfully!");
      if (addNotification) {
        addNotification(`Course "${title}" was permanently deleted from directory.`);
      }
      setCourses(courses.filter((course) => course._id !== id));
    } catch (error) {
      toast.error("Failed to delete the course.");
    }
  }

  if (loading) return <div className="page-container"><h2>Loading Courses Directory...</h2></div>;

  return (
    <div className="page-container">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1>Course Directory</h1>
          <p>Manage courses, view active enrollment metrics, and publish/remove programs.</p>
        </div>
        <Link to="/add-course" className="btn-primary" style={{ textDecoration: 'none' }}>
          <FaPlus /> Add New Course
        </Link>
      </div>

      <div style={{ marginBottom: '1.5rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
        Total Courses Registered: <span className="tag" style={{ marginLeft: '0.5rem', fontSize: '0.9rem' }}>{courses.length}</span>
      </div>

      {courses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <h3>No courses found in database.</h3>
          <p style={{ color: 'var(--text-muted)', margin: '0.75rem 0 1.5rem 0' }}>Get started by adding your first class to the catalog.</p>
          <Link to="/add-course" className="btn-primary" style={{ textDecoration: 'none' }}>
            Create Course
          </Link>
        </div>
      ) : (
        <div className="courses-table-container">
          <table className="courses-table">
            <thead>
              <tr>
                <th>Course Name</th>
                <th>Category</th>
                <th>Instructor</th>
                <th>Enrolled Learners</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course._id}>
                  <td className="table-title-cell">
                    <Link to={`/course-details/${course._id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {course.title}
                    </Link>
                  </td>
                  <td>
                    <span className="tag">{course.category || "General"}</span>
                  </td>
                  <td style={{ fontWeight: '500' }}>
                    {course.instructor || "TBD"}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600' }}>
                      <FaUsers style={{ color: 'var(--primary-color)' }} /> {course.students || 0}
                    </div>
                  </td>
                  <td>
                    <button 
                      className="btn-danger-sm"
                      onClick={() => handleDelete(course._id, course.title)}
                    >
                      <FaTrash /> Delete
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
}

export default Courses;
