import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  FaUserTie, 
  FaBook, 
  FaClock, 
  FaVideo, 
  FaArrowLeft, 
  FaUsers,
  FaStar,
  FaRegStar,
  FaPen
} from "react-icons/fa";
import API from "../api/courseApi";
import { toast } from "react-toastify";

function CourseDetails({ addNotification }) {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Interactive Checklist State
  const [enrolled, setEnrolled] = useState(false);
  const [completedModules, setCompletedModules] = useState([]);
  
  // Reviews & Rating System State
  const [reviews, setReviews] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    fetchCourseDetails();
    
    // Check local storage for enrollment
    const isEnrolled = localStorage.getItem(`enrolled_${id}`) === "true";
    setEnrolled(isEnrolled);
    
    // Check local storage for checklist progress
    const savedProgress = localStorage.getItem(`progress_${id}`);
    if (savedProgress) {
      try {
        setCompletedModules(JSON.parse(savedProgress));
      } catch (e) {
        setCompletedModules([]);
      }
    }
    
    // Check local storage for reviews, or load seeded ones
    const savedReviews = localStorage.getItem(`reviews_${id}`);
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        setReviews([]);
      }
    } else {
      const defaultReviews = [
        { id: "r1", name: "Alex Mercer", rating: 5, comment: "Fantastic material! The exercises were extremely practical, and the instructor explained concepts very clearly.", date: "2 days ago" },
        { id: "r2", name: "Sophia Chen", rating: 4, comment: "Very well structured. It starts simple but goes deep into intermediate topics. Highly recommended.", date: "1 week ago" }
      ];
      setReviews(defaultReviews);
      localStorage.setItem(`reviews_${id}`, JSON.stringify(defaultReviews));
    }
  }, [id]);

  async function fetchCourseDetails() {
    try {
      const response = await API.get(`/courses/${id}`);
      setCourse(response.data);
    } catch (err) {
      setError("Unable to load course details.");
      toast.error("Failed to load course details.");
    } finally {
      setLoading(false);
    }
  }

  async function handleEnroll() {
    if (enrolled) return;
    try {
      const response = await API.put(`/courses/${id}/enroll`);
      setCourse(response.data);
      setEnrolled(true);
      localStorage.setItem(`enrolled_${id}`, "true");
      toast.success("Enrolled in course successfully!");
      if (addNotification) {
        addNotification(`You successfully enrolled in "${response.data.title}".`);
      }
    } catch (err) {
      toast.error("Enrollment failed. Please try again.");
    }
  }

  const toggleModule = (index) => {
    let updated;
    if (completedModules.includes(index)) {
      updated = completedModules.filter(m => m !== index);
    } else {
      updated = [...completedModules, index];
    }
    setCompletedModules(updated);
    localStorage.setItem(`progress_${id}`, JSON.stringify(updated));
    
    if (updated.length === mockModules.length) {
      toast.success("Congratulations! You have completed all course modules!");
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      toast.error("Please enter both your name and review comment.");
      return;
    }
    
    const newReview = {
      id: Date.now().toString(),
      name: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: "Just Now"
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews_${id}`, JSON.stringify(updatedReviews));
    
    // Reset form
    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
    toast.success("Thank you! Your review has been posted.");
  };

  if (loading) return <div className="page-container"><h2>Loading Course Details...</h2></div>;
  if (error || !course) return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <h2 style={{ color: 'var(--accent-danger)' }}>{error || "Course not found"}</h2>
      <Link to="/" className="btn-primary" style={{ marginTop: '1.5rem', textDecoration: 'none' }}>
        <FaArrowLeft /> Back to Dashboard
      </Link>
    </div>
  );

  const mockModules = [
    `Module 1: Orientation & Foundations`,
    `Module 2: Core Concepts & Syntax`,
    `Module 3: Building Interactive Features`,
    `Module 4: Best Practices & Techniques`,
    `Module 5: Designing Responsive Architecture`,
    `Module 6: Final Capstone Project Build`
  ];

  const progressPercent = Math.round((completedModules.length / mockModules.length) * 100);

  // Calculate average rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: '600' }}>
          <FaArrowLeft /> Back to Dashboard
        </Link>
      </div>

      <div className="course-details">
        <div className="course-details-main">
          {/* Hero Header */}
          <section className="course-hero-header">
            <span className="course-hero-category">{course.category || "General"}</span>
            <h1>{course.title}</h1>
            <p>{course.description || "Take your skills to the next level with hands-on practice, real-world examples, and expert mentorship."}</p>
          </section>

          {/* Info Card Grid */}
          <section className="course-info-grid">
            <div className="info-card">
              <FaBook />
              <h3>Category</h3>
              <p>{course.category || "General"}</p>
            </div>
            <div className="info-card">
              <FaUserTie />
              <h3>Instructor</h3>
              <p>{course.instructor || "SkillHub Staff"}</p>
            </div>
            <div className="info-card">
              <FaClock />
              <h3>Duration</h3>
              <p>{course.duration || "4 Weeks"}</p>
            </div>
            <div className="info-card">
              <FaVideo />
              <h3>Lessons</h3>
              <p>{course.lessons || 10} Videos</p>
            </div>
          </section>

          {/* Curriculum Checklist */}
          <section className="curriculum-section">
            <h2>Course Modules</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Check off modules as you complete them to track your learning journey.
            </p>
            
            {mockModules.map((moduleName, index) => {
              const isCompleted = completedModules.includes(index);
              return (
                <div 
                  key={index} 
                  className={`module-card ${isCompleted ? "completed" : ""}`}
                  onClick={() => toggleModule(index)}
                >
                  <input 
                    type="checkbox" 
                    className="module-checkbox" 
                    checked={isCompleted}
                    onChange={() => {}} /* Handled by parent card click */
                  />
                  <span className="module-text">{moduleName}</span>
                </div>
              );
            })}
          </section>

          {/* Reviews & Ratings Section */}
          <section className="reviews-section">
            <h2>Student Feedback</h2>
            
            <div className="rating-summary-box">
              <div className="rating-big-number">{averageRating}</div>
              <div className="rating-stars-wrapper">
                <div className="rating-stars-row">
                  {[1, 2, 3, 4, 5].map((num) => {
                    const avgNum = parseFloat(averageRating);
                    if (num <= Math.round(avgNum)) {
                      return <FaStar key={num} />;
                    } else {
                      return <FaRegStar key={num} className="empty" />;
                    }
                  })}
                </div>
                <div className="rating-reviews-count">Course Rating ({reviews.length} reviews)</div>
              </div>
            </div>

            <div className="reviews-list">
              {reviews.map((rev) => (
                <div key={rev.id} className="review-item">
                  <div className="review-header">
                    <span className="review-author">{rev.name}</span>
                    <span className="review-stars">
                      {[1, 2, 3, 4, 5].map((num) => num <= rev.rating ? <FaStar key={num} /> : <FaRegStar key={num} />)}
                    </span>
                  </div>
                  <p className="review-text">{rev.comment}</p>
                </div>
              ))}
            </div>

            {/* Write a review Form */}
            <form onSubmit={handleReviewSubmit} className="write-review-form">
              <h3>
                <FaPen style={{ fontSize: '0.9rem', marginRight: '0.4rem' }} /> Share Your Experience
              </h3>
              
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>Select Rating Stars</label>
                <div className="stars-selector">
                  {[1, 2, 3, 4, 5].map((num) => {
                    const isSelected = num <= reviewRating;
                    const isHovered = num <= hoverRating;
                    return (
                      <FaStar 
                        key={num}
                        className={isHovered ? "hovered" : isSelected ? "selected" : ""}
                        onMouseEnter={() => setHoverRating(num)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setReviewRating(num)}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label htmlFor="review-name">Name</label>
                <input
                  id="review-name"
                  type="text"
                  placeholder="Your full name"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label htmlFor="review-comment">Review Comment</label>
                <textarea
                  id="review-comment"
                  rows="3"
                  placeholder="What did you like about this course?"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '0.6rem 1.25rem' }}>
                Submit Review
              </button>
            </form>
          </section>
        </div>

        <div className="course-details-sidebar">
          {/* Enrollment Widget */}
          <div className="detail-widget enroll-widget">
            <div className="enroll-price">Free Enrollment</div>
            <button 
              className="btn-enroll" 
              onClick={handleEnroll}
              disabled={enrolled}
            >
              {enrolled ? "You Are Enrolled" : "Enroll Now"}
            </button>
            <div className="enroll-stats">
              <FaUsers />
              <span>{course.students || 0} Learners Enrolled</span>
            </div>
          </div>

          {/* Course Progress Widget */}
          <div className="detail-widget progress-widget">
            <h3>Your Course Progress</h3>
            <div className="progress-header">
              <span>{progressPercent}% Complete</span>
              <span>{completedModules.length} / {mockModules.length} Modules</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p>
              {progressPercent === 100 
                ? "Perfect! You've finished everything. Ready for your certificate?"
                : "Keep it up! Complete all milestone items to master the curriculum."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
