import API_BASE_URL from "./api";

import { useEffect, useState } from "react";
import {
  Users,
  CalendarDays,
  Search,
  MessageSquare,
  MapPin,
  Clock,
  Plus,
  Send,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Star,
  Trophy,
  Music,
  Code,
  Lightbulb,
} from "lucide-react";
import "./StudentCentre.css";

const API_URL = `${API_BASE_URL}/api/student-centre`;

const tabs = [
  { id: "clubs", label: "Clubs", icon: Users },
  { id: "events", label: "Events", icon: CalendarDays },
  { id: "lost", label: "Lost & Found", icon: Search },
  { id: "feedback", label: "Feedback", icon: MessageSquare },
];

const clubIcons = {
  Technology: Code,
  Cultural: Music,
  Sports: Trophy,
  Innovation: Lightbulb,
};

function StudentCentre() {
  const [activeTab, setActiveTab] = useState("clubs");
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [items, setItems] = useState([]);
  const [feedback, setFeedback] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [registration, setRegistration] = useState({
    studentName: "",
    studentId: "",
  });
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [itemForm, setItemForm] = useState({
    title: "",
    description: "",
    type: "Lost",
    category: "Personal Items",
    location: "",
    contact: "",
  });

  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    category: "General",
    message: "",
    rating: 5,
  });

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const endpoints = [
        `${API_URL}/clubs`,
        `${API_URL}/events`,
        `${API_URL}/lost-found`,
        `${API_URL}/feedback`,
      ];

      const responses = await Promise.all(
        endpoints.map((url) => fetch(url))
      );

      if (responses.some((response) => !response.ok)) {
        throw new Error("Unable to load Student Centre data.");
      }

      const results = await Promise.all(
        responses.map((response) => response.json())
      );

      setClubs(results[0].data || []);
      setEvents(results[1].data || []);
      setItems(results[2].data || []);
      setFeedback(results[3].data || []);
    } catch (err) {
      setError(
        err.message || "Unable to connect to the Java backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showNotice = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 3500);
  };

  const registerForEvent = async (eventId) => {
    if (!registration.studentName.trim() || !registration.studentId.trim()) {
      setError("Please enter your name and student ID.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/events/${eventId}/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(registration),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Registration failed.");
      }

      setSelectedEvent(null);
      setRegistration({ studentName: "", studentId: "" });
      showNotice("Successfully registered for the event!");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const reportItem = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/lost-found`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemForm),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to report item.");
      }

      setItemForm({
        title: "",
        description: "",
        type: "Lost",
        category: "Personal Items",
        location: "",
        contact: "",
      });

      showNotice("Your item has been reported successfully!");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const submitFeedback = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackForm),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit feedback.");
      }

      setFeedbackForm({
        name: "",
        category: "General",
        message: "",
        rating: 5,
      });

      showNotice("Thank you! Your feedback was submitted.");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const stats = [
    { label: "Student Clubs", value: clubs.length, icon: Users },
    { label: "Upcoming Events", value: events.length, icon: CalendarDays },
    { label: "Reported Items", value: items.length, icon: Search },
    { label: "Feedback Entries", value: feedback.length, icon: MessageSquare },
  ];

  return (
    <div className="student-centre">
      <div className="sc-header">
        <div>
          <div className="sc-eyebrow">CAMPUSVERSE COMMUNITY</div>
          <h1>Student Centre</h1>
          <p>
            Connect with campus life, explore events and make your student
            experience better.
          </p>
        </div>

        <button className="sc-refresh" onClick={loadData} disabled={loading}>
          <RefreshCw size={16} className={loading ? "sc-spinning" : ""} />
          Refresh
        </button>
      </div>

      <div className="sc-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="sc-stat-card" key={stat.label}>
              <div className="sc-stat-icon">
                <Icon size={21} />
              </div>
              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {notice && (
        <div className="sc-notice">
          <CheckCircle size={18} />
          {notice}
        </div>
      )}

      {error && (
        <div className="sc-error">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      <div className="sc-tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => {
                setActiveTab(tab.id);
                setError("");
              }}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="sc-loading">
          <RefreshCw size={25} className="sc-spinning" />
          <p>Loading Student Centre...</p>
        </div>
      ) : (
        <>
          {activeTab === "clubs" && (
            <section className="sc-section">
              <div className="sc-section-heading">
                <div>
                  <h2>Explore Student Clubs</h2>
                  <p>Discover communities and activities around campus.</p>
                </div>
              </div>

              <div className="sc-club-grid">
                {clubs.map((club) => {
                  const Icon = clubIcons[club.category] || Users;

                  return (
                    <article className="sc-club-card" key={club.id}>
                      <div className="sc-club-icon">
                        <Icon size={25} />
                      </div>
                      <span className="sc-category">{club.category}</span>
                      <h3>{club.name}</h3>
                      <p>{club.description}</p>
                      <div className="sc-club-members">
                        <Users size={16} />
                        {club.members} members
                      </div>
                    </article>
                  );
                })}
              </div>

              {clubs.length === 0 && (
                <div className="sc-empty">No clubs available yet.</div>
              )}
            </section>
          )}

          {activeTab === "events" && (
            <section className="sc-section">
              <div className="sc-section-heading">
                <div>
                  <h2>Campus Events</h2>
                  <p>Explore events and register to participate.</p>
                </div>
              </div>

              <div className="sc-event-grid">
                {events.map((event) => (
                  <article className="sc-event-card" key={event.id}>
                    <div className="sc-event-top">
                      <span className="sc-category">{event.category}</span>
                      <CalendarDays size={22} />
                    </div>

                    <h3>{event.title}</h3>
                    <p>{event.description}</p>

                    <div className="sc-event-info">
                      <span>
                        <Clock size={15} />
                        {formatDate(event.date)}
                      </span>
                      <span>
                        <MapPin size={15} />
                        {event.venue}
                      </span>
                      <span>
                        <Users size={15} />
                        {event.registrations} registrations
                      </span>
                    </div>

                    <button
                      className="sc-primary-btn"
                      onClick={() => {
                        setSelectedEvent(event.id);
                        setError("");
                      }}
                    >
                      Register Now
                    </button>

                    {selectedEvent === event.id && (
                      <form
                        className="sc-registration-form"
                        onSubmit={(e) => {
                          e.preventDefault();
                          registerForEvent(event.id);
                        }}
                      >
                        <input
                          placeholder="Your full name"
                          value={registration.studentName}
                          onChange={(e) =>
                            setRegistration({
                              ...registration,
                              studentName: e.target.value,
                            })
                          }
                          required
                        />
                        <input
                          placeholder="Student ID (e.g. CV001)"
                          value={registration.studentId}
                          onChange={(e) =>
                            setRegistration({
                              ...registration,
                              studentId: e.target.value,
                            })
                          }
                          required
                        />
                        <div className="sc-form-actions">
                          <button type="submit" disabled={submitting}>
                            {submitting ? "Registering..." : "Confirm"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedEvent(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </article>
                ))}
              </div>

              {events.length === 0 && (
                <div className="sc-empty">No events available yet.</div>
              )}
            </section>
          )}

          {activeTab === "lost" && (
            <section className="sc-section">
              <div className="sc-section-heading">
                <div>
                  <h2>Lost & Found</h2>
                  <p>Report lost belongings or items found on campus.</p>
                </div>
              </div>

              <div className="sc-two-column">
                <form className="sc-form-card" onSubmit={reportItem}>
                  <h3>
                    <Plus size={19} /> Report an Item
                  </h3>

                  <label>Report Type</label>
                  <select
                    value={itemForm.type}
                    onChange={(e) =>
                      setItemForm({ ...itemForm, type: e.target.value })
                    }
                  >
                    <option value="Lost">I lost something</option>
                    <option value="Found">I found something</option>
                  </select>

                  <label>Item Name</label>
                  <input
                    placeholder="e.g. Water Bottle"
                    value={itemForm.title}
                    onChange={(e) =>
                      setItemForm({ ...itemForm, title: e.target.value })
                    }
                    required
                  />

                  <label>Description</label>
                  <textarea
                    placeholder="Describe the item..."
                    value={itemForm.description}
                    onChange={(e) =>
                      setItemForm({
                        ...itemForm,
                        description: e.target.value,
                      })
                    }
                    required
                  />

                  <label>Category</label>
                  <select
                    value={itemForm.category}
                    onChange={(e) =>
                      setItemForm({ ...itemForm, category: e.target.value })
                    }
                  >
                    <option>Personal Items</option>
                    <option>Electronics</option>
                    <option>Books</option>
                    <option>Documents</option>
                    <option>Other</option>
                  </select>

                  <label>Location</label>
                  <input
                    placeholder="Where was it lost or found?"
                    value={itemForm.location}
                    onChange={(e) =>
                      setItemForm({ ...itemForm, location: e.target.value })
                    }
                  />

                  <label>Contact / Student ID</label>
                  <input
                    placeholder="Your contact details or student ID"
                    value={itemForm.contact}
                    onChange={(e) =>
                      setItemForm({ ...itemForm, contact: e.target.value })
                    }
                  />

                  <button className="sc-primary-btn" disabled={submitting}>
                    <Send size={16} />
                    {submitting ? "Submitting..." : "Submit Report"}
                  </button>
                </form>

                <div className="sc-items-panel">
                  <h3>Reported Items</h3>

                  {items.length === 0 ? (
                    <div className="sc-empty">
                      No items reported yet.
                    </div>
                  ) : (
                    items.map((item) => (
                      <article className="sc-item-card" key={item.id}>
                        <div className="sc-item-heading">
                          <h4>{item.title}</h4>
                          <span
                            className={
                              item.type === "Lost"
                                ? "sc-status-lost"
                                : "sc-status-found"
                            }
                          >
                            {item.type}
                          </span>
                        </div>
                        <p>{item.description}</p>
                        <div className="sc-item-meta">
                          <span>{item.category}</span>
                          {item.location && (
                            <span>
                              <MapPin size={14} /> {item.location}
                            </span>
                          )}
                          <span>{formatDate(item.date)}</span>
                        </div>
                        {item.contact && (
                          <small>Contact: {item.contact}</small>
                        )}
                      </article>
                    ))
                  )}
                </div>
              </div>
            </section>
          )}

          {activeTab === "feedback" && (
            <section className="sc-section">
              <div className="sc-section-heading">
                <div>
                  <h2>Student Feedback</h2>
                  <p>Share your ideas and help improve campus life.</p>
                </div>
              </div>

              <div className="sc-two-column">
                <form className="sc-form-card" onSubmit={submitFeedback}>
                  <h3>
                    <MessageSquare size={19} /> Share Feedback
                  </h3>

                  <label>Your Name</label>
                  <input
                    placeholder="Enter your name"
                    value={feedbackForm.name}
                    onChange={(e) =>
                      setFeedbackForm({
                        ...feedbackForm,
                        name: e.target.value,
                      })
                    }
                    required
                  />

                  <label>Feedback Category</label>
                  <select
                    value={feedbackForm.category}
                    onChange={(e) =>
                      setFeedbackForm({
                        ...feedbackForm,
                        category: e.target.value,
                      })
                    }
                  >
                    <option>General</option>
                    <option>Facilities</option>
                    <option>Academics</option>
                    <option>Events</option>
                    <option>Technology</option>
                  </select>

                  <label>Your Rating</label>
                  <div className="sc-rating">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        type="button"
                        key={rating}
                        aria-label={`${rating} stars`}
                        className={
                          rating <= feedbackForm.rating ? "selected" : ""
                        }
                        onClick={() =>
                          setFeedbackForm({ ...feedbackForm, rating })
                        }
                      >
                        <Star size={23} fill="currentColor" />
                      </button>
                    ))}
                  </div>

                  <label>Message</label>
                  <textarea
                    placeholder="Write your feedback or suggestion..."
                    value={feedbackForm.message}
                    onChange={(e) =>
                      setFeedbackForm({
                        ...feedbackForm,
                        message: e.target.value,
                      })
                    }
                    required
                  />

                  <button className="sc-primary-btn" disabled={submitting}>
                    <Send size={16} />
                    {submitting ? "Submitting..." : "Submit Feedback"}
                  </button>
                </form>

                <div className="sc-items-panel">
                  <h3>Community Feedback</h3>

                  {feedback.length === 0 ? (
                    <div className="sc-empty">
                      No feedback submitted yet.
                    </div>
                  ) : (
                    feedback.map((entry) => (
                      <article className="sc-feedback-card" key={entry.id}>
                        <div className="sc-item-heading">
                          <h4>{entry.name}</h4>
                          <span className="sc-category">
                            {entry.category}
                          </span>
                        </div>
                        <div className="sc-feedback-stars">
                          {Array.from(
                            { length: Number(entry.rating) || 0 },
                            (_, i) => <Star key={i} size={14} fill="currentColor" />
                          )}
                        </div>
                        <p>{entry.message}</p>
                        <small>{formatDate(entry.date)}</small>
                      </article>
                    ))
                  )}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <div className="sc-footer">
        <CheckCircle size={15} />
        Student Centre connected to the CampusVerse Java backend
      </div>
    </div>
  );
}

export default StudentCentre;
