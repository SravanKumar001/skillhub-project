import { FaTimes, FaBell, FaInfoCircle, FaCheckCircle, FaTrashAlt } from "react-icons/fa";

function NotificationDrawer({ isOpen, setIsOpen, notifications, clearNotifications }) {
  return (
    <>
      {/* Backdrop overlay for right-side drawer */}
      {isOpen && (
        <div 
          className="sidebar-overlay" 
          style={{ display: 'block', zIndex: 1002 }}
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <div className={`notification-drawer ${isOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h3>
            <FaBell /> Recent Activity
          </h3>
          <button className="btn-icon-delete" onClick={() => setIsOpen(false)}>
            <FaTimes style={{ fontSize: '1.25rem' }} />
          </button>
        </div>

        <div className="drawer-body">
          {notifications.length === 0 ? (
            <div className="drawer-empty-state">
              <FaInfoCircle style={{ fontSize: '2rem', color: 'var(--text-muted)' }} />
              <p>No recent activity notifications.</p>
            </div>
          ) : (
            <ul className="notification-list">
              {notifications.map((notif) => {
                // Determine icon based on message content
                let icon = <FaInfoCircle style={{ color: 'var(--primary-color)' }} />;
                if (notif.text.includes("successfully") || notif.text.includes("Enrolled")) {
                  icon = <FaCheckCircle style={{ color: 'var(--accent-success)' }} />;
                } else if (notif.text.includes("deleted") || notif.text.includes("removed")) {
                  icon = <FaTrashAlt style={{ color: 'var(--accent-danger)' }} />;
                }

                return (
                  <li key={notif.id} className="notification-item">
                    <div className="notification-icon">{icon}</div>
                    <div className="notification-content">
                      <p className="notification-text">{notif.text}</p>
                      <span className="notification-time">{notif.time}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {notifications.length > 0 && (
          <div className="drawer-footer">
            <button className="btn-clear-all" onClick={clearNotifications}>
              Clear All Logs
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default NotificationDrawer;
