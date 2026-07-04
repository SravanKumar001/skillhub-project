import { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import CourseCard from "../components/CourseCard";
import API from "../api/courseApi";

function Home() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const dropdownRef = useRef(null);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "";

  useEffect(() => {
    fetchCourses();
    
    // Close suggestion box on outside click
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  async function fetchCourses() {
    try {
      const response = await API.get("/courses");
      setCourses(response.data);
    } catch (err) {
      setError("Unable to Load Courses");
    } finally {
      setLoading(false);
    }
  }

  const handleCategorySelect = (categoryName) => {
    if (categoryName === "") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", categoryName);
    }
    setSearchParams(searchParams);
  };

  if (loading) return <div className="page-container"><h2>Loading Courses...</h2></div>;
  if (error) return <div className="page-container"><h2 style={{ color: 'var(--accent-danger)' }}>{error}</h2></div>;

  const categories = ["", "Frontend", "Backend", "Database", "Cloud"];

  // Filter courses by category and text search
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "" || (course.category && course.category.toLowerCase() === selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  // Calculate suggestions
  const searchSuggestions = search.trim() !== "" 
    ? courses.filter(course => course.title.toLowerCase().includes(search.toLowerCase())).slice(0, 5)
    : [];

  return (
    <>
      <Hero />
      
      <div className="search-container" ref={dropdownRef}>
        <div className="search-input-wrapper">
          <input
            className="search"
            type="text"
            placeholder="Search courses by title..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
          />
          
          {/* Autocomplete Suggestions Box */}
          {showSuggestions && searchSuggestions.length > 0 && (
            <ul className="autocomplete-dropdown">
              {searchSuggestions.map((course) => (
                <li 
                  key={course._id} 
                  className="autocomplete-item"
                  onClick={() => {
                    navigate(`/course-details/${course._id}`);
                    setShowSuggestions(false);
                  }}
                >
                  <span className="autocomplete-title">{course.title}</span>
                  <span className="autocomplete-category">{course.category || "General"}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-tab ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => handleCategorySelect(cat)}
            >
              {cat === "" ? "All Classes" : cat}
            </button>
          ))}
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="page-container" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>No courses found match your filters.</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Try choosing another category or clearing the search text.</p>
        </div>
      ) : (
        <div className="courses">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course._id}
              _id={course._id}
              title={course.title}
              students={course.students}
              category={course.category}
              description={course.description}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Home;
