import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";
import { FaMoon, FaSun, FaBars, FaGraduationCap, FaBell } from "react-icons/fa";

function Navbar({ sidebarOpen, setSidebarOpen, notificationsCount, setNotificationDrawerOpen }) {
  const [open, setOpen] = useState(false);
  const { dark, setDark } = useContext(ThemeContext);
  const location = useLocation();

  return (
    <nav>
      <div className="nav-brand-section">
        <button 
          className="menu-toggle" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Sidebar"
        >
          <FaBars />
        </button>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2>
            <FaGraduationCap /> SkillHub
          </h2>
        </Link>
      </div>

      <ul>
        <li>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Dashboard
          </Link>
        </li>
        <li onClick={() => setOpen(!open)} className="menu-item">
          Manage Courses ▼
          {open && (
            <div className="dropdown">
              <Link to="/courses" onClick={() => setOpen(false)}>
                Course Directory
              </Link>
              <Link to="/add-course" onClick={() => setOpen(false)}>
                Add New Course
              </Link>
            </div>
          )}
        </li>
        <li>
          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>
            Contact
          </Link>
        </li>
      </ul>

      <div className="nav-actions">
        <button 
          className="theme-btn" 
          onClick={() => setNotificationDrawerOpen(prev => !prev)}
          style={{ position: "relative" }}
          aria-label="Notifications"
        >
          <FaBell />
          {notificationsCount > 0 && (
            <span className="notif-badge">{notificationsCount}</span>
          )}
        </button>
        <button className="theme-btn" onClick={() => setDark(!dark)} aria-label="Toggle Theme">
          {dark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
