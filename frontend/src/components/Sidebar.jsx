import { Link, useLocation } from "react-router-dom";
import { 
  FaLaptopCode, 
  FaServer, 
  FaDatabase, 
  FaCloud, 
  FaThLarge, 
  FaPlusCircle, 
  FaEnvelope,
  FaBookOpen
} from "react-icons/fa";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const activeCategory = searchParams.get("category");

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Backdrop overlay for mobile to tap to close */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay" 
          style={{ display: 'block' }}
          onClick={closeSidebar}
        ></div>
      )}

      <aside>
        <h3>Categories</h3>
        <ul className="sidebar-menu">
          <li>
            <Link 
              to="/" 
              className={`sidebar-link ${location.pathname === "/" && !activeCategory ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaBookOpen /> All Categories
            </Link>
          </li>
          <li>
            <Link 
              to="/?category=Frontend" 
              className={`sidebar-link ${activeCategory === "Frontend" ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaLaptopCode /> Frontend
            </Link>
          </li>
          <li>
            <Link 
              to="/?category=Backend" 
              className={`sidebar-link ${activeCategory === "Backend" ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaServer /> Backend
            </Link>
          </li>
          <li>
            <Link 
              to="/?category=Database" 
              className={`sidebar-link ${activeCategory === "Database" ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaDatabase /> Database
            </Link>
          </li>
          <li>
            <Link 
              to="/?category=Cloud" 
              className={`sidebar-link ${activeCategory === "Cloud" ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaCloud /> Cloud
            </Link>
          </li>
        </ul>

        <hr />

        <h3>Quick Menu</h3>
        <ul className="sidebar-menu">
          <li>
            <Link 
              to="/" 
              className={`sidebar-link ${location.pathname === "/" && !location.search ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaThLarge /> Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/add-course" 
              className={`sidebar-link ${location.pathname === "/add-course" ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaPlusCircle /> Add Course
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className={`sidebar-link ${location.pathname === "/contact" ? "active" : ""}`}
              onClick={closeSidebar}
            >
              <FaEnvelope /> Contact Us
            </Link>
          </li>
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
