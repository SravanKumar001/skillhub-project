import { useState } from "react";
import API from "../api/courseApi";
import { toast } from "react-toastify";
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaTrash, 
  FaPaperPlane,
  FaCommentAlt
} from "react-icons/fa";

function Contact({ addNotification }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [messages, setMessages] = useState([]);
  const [showMessages, setShowMessages] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await API.post("/contact", formData);
      toast.success("Message sent successfully!");
      if (addNotification) {
        addNotification(`New feedback message submitted by ${formData.name}.`);
      }
      setFormData({
        name: "",
        email: "",
        message: "",
      });
      if (showMessages) {
        fetchMessages();
      }
    } catch (error) {
      toast.error("Failed to send message.");
    }
  }

  async function fetchMessages() {
    try {
      const response = await API.get("/contact");
      setMessages(response.data);
      setShowMessages(true);
    } catch (error) {
      toast.error("Unable to load messages.");
    }
  }

  async function handleDeleteMessage(id) {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }
    try {
      await API.delete(`/contact/${id}`);
      toast.success("Message deleted successfully!");
      if (addNotification) {
        addNotification(`Feedback message was deleted from the Message Center.`);
      }
      setMessages(messages.filter((msg) => msg._id !== id));
    } catch (error) {
      toast.error("Failed to delete the message.");
    }
  }

  return (
    <div className="page-container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Have questions about SkillHub? Drop us a line and our team will get back to you shortly.</p>
      </div>

      <div className="contact-layout">
        <div>
          <h3>Get In Touch</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: '1.6' }}>
            We'd love to hear from you. Our support crew is available 24/7 to help resolve technical, account, or billing issues.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <FaEnvelope />
              <span>support@skillhub.com</span>
            </div>
            <div className="contact-info-item">
              <FaPhone />
              <span>+1 (555) 019-2834</span>
            </div>
            <div className="contact-info-item">
              <FaMapMarkerAlt />
              <span>100 Innovation Way, San Francisco, CA</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows="4"
              placeholder="How can we help you?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-submit" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaPaperPlane /> Send Message
          </button>
        </form>
      </div>

      <div className="received-messages-section">
        <div className="messages-header">
          <h2>Message Center</h2>
          <button className="theme-btn" onClick={fetchMessages} style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaCommentAlt /> {showMessages ? "Refresh Messages" : "View Feedback Messages"}
          </button>
        </div>

        {showMessages && (
          <div>
            {messages.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No feedback submissions available.</p>
            ) : (
              <div className="messages-grid">
                {messages.map((msg) => (
                  <div key={msg._id} className="message-card">
                    <div>
                      <h4>{msg.name}</h4>
                      <div className="message-email">{msg.email}</div>
                    </div>
                    <div className="message-content">{msg.message}</div>
                    <div className="message-card-footer">
                      <span>{msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : "Just Now"}</span>
                      <button 
                        className="btn-icon-delete"
                        onClick={() => handleDeleteMessage(msg._id)}
                        title="Delete Message"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Contact;
