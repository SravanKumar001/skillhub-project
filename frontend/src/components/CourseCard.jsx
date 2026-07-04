import { Link } from "react-router-dom";
import { FaUsers } from "react-icons/fa";

function CourseCard({ _id, title, students, category, description }) {
  return (
    <div className="card">
      <div className="card-category">{category || "General"}</div>
      <h2>{title}</h2>
      <p className="card-desc">
        {description || "Explore and master this subject with step-by-step interactive lessons and structured guides."}
      </p>
      <div className="card-footer">
        <div className="card-students">
          <FaUsers /> {students || 0} Learners
        </div>
        <Link to={`/course-details/${_id}`} className="card-btn">
          View Course
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
