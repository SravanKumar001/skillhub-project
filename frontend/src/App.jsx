import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import AddCourse from "./pages/AddCourse";
import CourseDetails from "./pages/CourseDetails";
import NotificationDrawer from "./components/NotificationDrawer";
import { ThemeProvider } from "./components/ThemeContext";
import { ToastContainer } from "react-toastify";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("skillhub_notifications");
    return saved ? JSON.parse(saved) : [
      { id: "1", text: "Welcome to SkillHub! Start by exploring our courses.", time: "10:00 AM" }
    ];
  });

  useEffect(() => {
    localStorage.setItem("skillhub_notifications", JSON.stringify(notifications));
  }, [notifications]);

  const addNotification = (text) => {
    const newNotif = {
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
    addNotification("Logged activity cleared successfully.");
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className={sidebarOpen ? "sidebar-open" : ""}>
          <Navbar 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
            notificationsCount={notifications.length}
            setNotificationDrawerOpen={setNotificationDrawerOpen}
          />
          <div className="layout">
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses addNotification={addNotification} />} />
                <Route path="/contact" element={<Contact addNotification={addNotification} />} />
                <Route path="/add-course" element={<AddCourse addNotification={addNotification} />} />
                <Route path="/course-details/:id" element={<CourseDetails addNotification={addNotification} />} />
              </Routes>
            </main>
          </div>
          <NotificationDrawer 
            isOpen={notificationDrawerOpen} 
            setIsOpen={setNotificationDrawerOpen} 
            notifications={notifications}
            clearNotifications={clearNotifications}
          />
          <Footer />
        </div>
        <ToastContainer position="top-right" autoClose={3000} />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
