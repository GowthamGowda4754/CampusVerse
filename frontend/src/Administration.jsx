import API_BASE_URL from "./api";
import { useEffect, useState } from "react";
import {
  Users,
  GraduationCap,
  Wallet,
  Megaphone,
  LayoutDashboard,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
} from "lucide-react";
import "./Administration.css";

const API = `${API_BASE_URL}/api/administration`;

export default function Administration() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [dashboard, setDashboard] = useState({});
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [fees, setFees] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false);

  const emptyStudent = {
    name: "",
    department: "CSE",
    semester: "2nd Semester",
    email: "",
  };

  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    message: "",
    category: "General",
  });

  async function loadData() {
    setLoading(true);
    setMessage("");

    try {
      const [d, s, f, feesData, a] = await Promise.all([
        fetch(`${API}/dashboard`),
        fetch(`${API}/students`),
        fetch(`${API}/faculty`),
        fetch(`${API}/fees`),
        fetch(`${API}/announcements`),
      ]);

      if (![d, s, f, feesData, a].every((response) => response.ok)) {
        throw new Error("Could not load Administration data.");
      }

      setDashboard(await d.json());
      setStudents(await s.json());
      setFaculty(await f.json());
      setFees(await feesData.json());
      setAnnouncements(await a.json());
    } catch (error) {
      setMessage(error.message || "Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function openAddStudent() {
    setEditingStudent(null);
    setStudentForm(emptyStudent);
    setShowStudentForm(true);
  }

  function openEditStudent(student) {
    setEditingStudent(student);
    setStudentForm({
      name: student.name,
      department: student.department,
      semester: student.semester,
      email: student.email,
    });
    setShowStudentForm(true);
  }

  async function saveStudent(event) {
    event.preventDefault();

    const url = editingStudent
      ? `${API}/students/${editingStudent.id}`
      : `${API}/students`;

    try {
      const response = await fetch(url, {
        method: editingStudent ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentForm),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not save student.");
      }

      setMessage(result.message);
      setShowStudentForm(false);
      setEditingStudent(null);
      setStudentForm(emptyStudent);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteStudent(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;

    try {
      const response = await fetch(`${API}/students/${student.id}`, {
        method: "DELETE",
      });
      const result = await response.json();

      if (!result.success) throw new Error(result.message);

      setMessage(result.message);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateFee(studentId, status) {
    try {
      const response = await fetch(`${API}/fees/${studentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();

      if (!result.success) throw new Error(result.message);

      setMessage(result.message);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function publishAnnouncement(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${API}/announcements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(announcementForm),
      });

      const result = await response.json();

      if (!result.success) throw new Error(result.message);

      setMessage(result.message);
      setAnnouncementForm({
        title: "",
        message: "",
        category: "General",
      });
      setShowAnnouncementForm(false);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  const tabs = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Faculty", icon: GraduationCap },
    { name: "Fees", icon: Wallet },
    { name: "Announcements", icon: Megaphone },
  ];

  return (
    <div className="admin-page">
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">CAMPUSVERSE MANAGEMENT</span>
          <h1>Administration</h1>
          <p>Manage student records, faculty, fees and campus announcements.</p>
        </div>

        <button className="admin-refresh" onClick={loadData}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="admin-tabs">
        {tabs.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={activeTab === name ? "active" : ""}
            onClick={() => setActiveTab(name)}
          >
            <Icon size={17} />
            {name}
          </button>
        ))}
      </div>

      {message && (
        <div className="admin-message">
          <span>{message}</span>
          <button onClick={() => setMessage("")} aria-label="Close message">
            <X size={16} />
          </button>
        </div>
      )}

      {loading ? (
        <div className="admin-loading">Loading administration data...</div>
      ) : (
        <>
          {activeTab === "Overview" && (
            <section>
              <div className="admin-stat-grid">
                <Stat icon={Users} label="Total Students" value={dashboard.totalStudents} />
                <Stat icon={GraduationCap} label="Total Faculty" value={dashboard.totalFaculty} />
                <Stat icon={Wallet} label="Fees Paid" value={dashboard.paidFees} />
                <Stat icon={Megaphone} label="Announcements" value={dashboard.totalAnnouncements} />
              </div>

              <div className="admin-overview-grid">
                <div className="admin-panel">
                  <h2>Fee Summary</h2>
                  <div className="admin-summary-row">
                    <span>Paid records</span>
                    <strong className="paid-text">{dashboard.paidFees || 0}</strong>
                  </div>
                  <div className="admin-summary-row">
                    <span>Pending records</span>
                    <strong className="pending-text">{dashboard.pendingFees || 0}</strong>
                  </div>
                  <div className="admin-summary-row">
                    <span>Total fee records</span>
                    <strong>{dashboard.totalFeeRecords || 0}</strong>
                  </div>
                </div>

                <div className="admin-panel">
                  <h2>Recent Announcements</h2>
                  {announcements.slice(0, 3).map((item) => (
                    <div className="admin-announcement-preview" key={item.id}>
                      <strong>{item.title}</strong>
                      <p>{item.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activeTab === "Students" && (
            <section className="admin-panel">
              <div className="admin-section-heading">
                <div>
                  <h2>Student Records</h2>
                  <p>View, add, edit and delete student records.</p>
                </div>
                <button className="admin-primary" onClick={openAddStudent}>
                  <Plus size={17} /> Add Student
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Semester</th>
                      <th>Email</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.department}</td>
                        <td>{student.semester}</td>
                        <td>{student.email}</td>
                        <td>
                          <div className="admin-actions">
                            <button
                              className="admin-icon-button"
                              onClick={() => openEditStudent(student)}
                              aria-label="Edit student"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              className="admin-icon-button danger"
                              onClick={() => deleteStudent(student)}
                              aria-label="Delete student"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {students.length === 0 && <p className="admin-empty">No students found.</p>}
              </div>
            </section>
          )}

          {activeTab === "Faculty" && (
            <section className="admin-panel">
              <h2>Faculty Directory</h2>
              <p className="admin-subtitle">Faculty members and their assigned subjects.</p>
              <div className="admin-faculty-grid">
                {faculty.map((teacher) => (
                  <div className="admin-faculty-card" key={teacher.id}>
                    <div className="admin-faculty-avatar">
                      <GraduationCap size={22} />
                    </div>
                    <div>
                      <strong>{teacher.name}</strong>
                      <span>{teacher.id}</span>
                      <p>{teacher.department}</p>
                      <small>{teacher.subject}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "Fees" && (
            <section className="admin-panel">
              <h2>Fee Management</h2>
              <p className="admin-subtitle">Update student fee payment status.</p>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Student ID</th>
                      <th>Student Name</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fees.map((fee) => (
                      <tr key={fee.studentId}>
                        <td>{fee.studentId}</td>
                        <td>{fee.studentName}</td>
                        <td>₹{Number(fee.amount).toLocaleString("en-IN")}</td>
                        <td>
                          <span className={`admin-status ${fee.status.toLowerCase()}`}>
                            {fee.status}
                          </span>
                        </td>
                        <td>
                          <select
                            value={fee.status}
                            onChange={(event) =>
                              updateFee(fee.studentId, event.target.value)
                            }
                          >
                            <option value="Paid">Paid</option>
                            <option value="Pending">Pending</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {fees.length === 0 && <p className="admin-empty">No fee records found.</p>}
              </div>
            </section>
          )}

          {activeTab === "Announcements" && (
            <section className="admin-panel">
              <div className="admin-section-heading">
                <div>
                  <h2>Campus Announcements</h2>
                  <p>Publish notices for the campus community.</p>
                </div>
                <button
                  className="admin-primary"
                  onClick={() => setShowAnnouncementForm(true)}
                >
                  <Plus size={17} /> New Announcement
                </button>
              </div>

              <div className="admin-announcement-list">
                {announcements.map((item) => (
                  <article className="admin-announcement-card" key={item.id}>
                    <div className="admin-announcement-top">
                      <span className="admin-category">{item.category}</span>
                      <small>{item.id}</small>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.message}</p>
                    <small>{new Date(item.createdAt).toLocaleString()}</small>
                  </article>
                ))}
                {announcements.length === 0 && (
                  <p className="admin-empty">No announcements yet.</p>
                )}
              </div>
            </section>
          )}
        </>
      )}

      {showStudentForm && (
        <div className="admin-modal-backdrop">
          <form className="admin-modal" onSubmit={saveStudent}>
            <div className="admin-modal-heading">
              <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>
              <button type="button" onClick={() => setShowStudentForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>
              Student Name
              <input
                required
                value={studentForm.name}
                onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                placeholder="Enter student name"
              />
            </label>

            <label>
              Department
              <select
                value={studentForm.department}
                onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })}
              >
                <option value="CSE">CSE</option>
                <option value="ISE">ISE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="ME">ME</option>
                <option value="Civil">Civil</option>
              </select>
            </label>

            <label>
              Semester
              <select
                value={studentForm.semester}
                onChange={(e) => setStudentForm({ ...studentForm, semester: e.target.value })}
              >
                {["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"].map((sem) => (
                  <option key={sem} value={`${sem} Semester`}>{sem} Semester</option>
                ))}
              </select>
            </label>

            <label>
              Email
              <input
                required
                type="email"
                value={studentForm.email}
                onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                placeholder="student@example.com"
              />
            </label>

            <button className="admin-primary admin-submit" type="submit">
              {editingStudent ? "Save Changes" : "Add Student"}
            </button>
          </form>
        </div>
      )}

      {showAnnouncementForm && (
        <div className="admin-modal-backdrop">
          <form className="admin-modal" onSubmit={publishAnnouncement}>
            <div className="admin-modal-heading">
              <h2>New Announcement</h2>
              <button type="button" onClick={() => setShowAnnouncementForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>
              Title
              <input
                required
                value={announcementForm.title}
                onChange={(e) =>
                  setAnnouncementForm({ ...announcementForm, title: e.target.value })
                }
                placeholder="Announcement title"
              />
            </label>

            <label>
              Category
              <select
                value={announcementForm.category}
                onChange={(e) =>
                  setAnnouncementForm({ ...announcementForm, category: e.target.value })
                }
              >
                <option>General</option>
                <option>Academic</option>
                <option>Notice</option>
                <option>Events</option>
              </select>
            </label>

            <label>
              Message
              <textarea
                required
                rows="4"
                value={announcementForm.message}
                onChange={(e) =>
                  setAnnouncementForm({ ...announcementForm, message: e.target.value })
                }
                placeholder="Write your announcement..."
              />
            </label>

            <button className="admin-primary admin-submit" type="submit">
              Publish Announcement
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="admin-stat-card">
      <div className="admin-stat-icon"><Icon size={21} /></div>
      <div>
        <span>{label}</span>
        <strong>{value ?? 0}</strong>
      </div>
    </div>
  );
}