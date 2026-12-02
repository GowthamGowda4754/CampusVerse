import API_BASE_URL from "./api";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  Users,
  CheckCircle,
  XCircle,
  CalendarDays,
  Clock,
  ClipboardCheck,
  BookOpen,
  Search,
} from "lucide-react";
import "./SmartClassroom.css";

const API_URL = `${API_BASE_URL}/api/classroom`;

export default function SmartClassroom() {
  const [students, setStudents] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [activeTab, setActiveTab] = useState("Attendance");
  const [search, setSearch] = useState("");
  const [attendanceSaved, setAttendanceSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load students and timetable from Java backend
  useEffect(() => {
    async function loadClassroomData() {
      try {
        setLoading(true);
        setError("");

        const [studentsResponse, timetableResponse] = await Promise.all([
          fetch(`${API_URL}/students`),
          fetch(`${API_URL}/timetable`),
        ]);

        if (!studentsResponse.ok || !timetableResponse.ok) {
          throw new Error("Unable to load classroom information.");
        }

        const studentsData = await studentsResponse.json();
        const timetableData = await timetableResponse.json();

        setStudents(studentsData);
        setTimetable(timetableData);
      } catch (err) {
        setError(err.message || "Could not connect to the backend.");
      } finally {
        setLoading(false);
      }
    }

    loadClassroomData();
  }, []);

  const presentCount = students.filter((student) => student.present).length;
  const absentCount = students.length - presentCount;

  const attendancePercentage = students.length
    ? Math.round((presentCount / students.length) * 100)
    : 0;

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.id.toLowerCase().includes(search.toLowerCase())
  );

  function updateAttendance(id, present) {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, present } : student
      )
    );
    setAttendanceSaved(false);
    setError("");
  }

  function markAll(present) {
    setStudents((current) =>
      current.map((student) => ({ ...student, present }))
    );
    setAttendanceSaved(false);
    setError("");
  }

  // Save attendance to Java backend
  async function saveAttendance() {
    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/attendance`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          students.map((student) => ({
            id: student.id,
            present: student.present,
          }))
        ),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save attendance.");
      }

      setAttendanceSaved(true);
    } catch (err) {
      setError(err.message || "Could not save attendance.");
      setAttendanceSaved(false);
    } finally {
      setSaving(false);
    }
  }

  const tabs = [
    { name: "Attendance", icon: ClipboardCheck },
    { name: "Class Schedule", icon: CalendarDays },
    { name: "Student Records", icon: Users },
  ];

  return (
    <div className="classroom-page">
      <section className="classroom-banner">
        <div>
          <span className="classroom-eyebrow">CAMPUSVERSE SMART SYSTEM</span>
          <h1>Smart Classroom 🎓</h1>
          <p>
            Manage attendance, explore class schedules and view student records.
          </p>
        </div>
        <div className="classroom-banner-icon">
          <GraduationCap size={75} />
        </div>
      </section>

      {error && (
        <div className="classroom-note">
          <XCircle size={22} />
          <div>
            <strong>Classroom notification</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      <section className="classroom-stats">
        <div className="classroom-stat">
          <Users />
          <div>
            <span>Total Students</span>
            <strong>{students.length}</strong>
          </div>
        </div>

        <div className="classroom-stat">
          <CheckCircle />
          <div>
            <span>Present</span>
            <strong>{presentCount}</strong>
          </div>
        </div>

        <div className="classroom-stat">
          <XCircle />
          <div>
            <span>Absent</span>
            <strong>{absentCount}</strong>
          </div>
        </div>

        <div className="classroom-stat">
          <ClipboardCheck />
          <div>
            <span>Attendance</span>
            <strong>{attendancePercentage}%</strong>
          </div>
        </div>
      </section>

      <section className="classroom-panel">
        <div className="classroom-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.name}
                className={activeTab === tab.name ? "active" : ""}
                onClick={() => setActiveTab(tab.name)}
              >
                <Icon size={17} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {activeTab === "Attendance" && (
          <div className="classroom-content">
            <div className="classroom-heading">
              <div>
                <h2>Attendance Management</h2>
                <p>Mark attendance for today's classroom session.</p>
              </div>
              <span className="classroom-date">
                <CalendarDays size={16} />
                {new Date().toLocaleDateString("en-IN")}
              </span>
            </div>

            <div className="attendance-progress">
              <div>
                <span>Class Attendance</span>
                <strong>{attendancePercentage}%</strong>
              </div>
              <div className="attendance-progress-track">
                <div
                  className="attendance-progress-fill"
                  style={{ width: `${attendancePercentage}%` }}
                />
              </div>
            </div>

            <div className="attendance-actions">
              <button onClick={() => markAll(true)} disabled={loading || saving}>
                Mark All Present
              </button>
              <button onClick={() => markAll(false)} disabled={loading || saving}>
                Mark All Absent
              </button>
            </div>

            <div className="student-list">
              {loading ? (
                <p>Loading students from backend...</p>
              ) : (
                students.map((student) => (
                  <div className="attendance-row" key={student.id}>
                    <div className="student-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <div className="student-info">
                      <strong>{student.name}</strong>
                      <span>
                        {student.id} · {student.semester}
                      </span>
                    </div>

                    <div className="attendance-controls">
                      <button
                        className={student.present ? "present-selected" : ""}
                        onClick={() => updateAttendance(student.id, true)}
                        disabled={saving}
                      >
                        Present
                      </button>
                      <button
                        className={!student.present ? "absent-selected" : ""}
                        onClick={() => updateAttendance(student.id, false)}
                        disabled={saving}
                      >
                        Absent
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="save-attendance-area">
              {attendanceSaved && (
                <span className="attendance-saved">
                  <CheckCircle size={16} /> Attendance saved successfully!
                </span>
              )}
              <button
                className="save-attendance"
                onClick={saveAttendance}
                disabled={loading || saving || students.length === 0}
              >
                <ClipboardCheck size={17} />
                {saving ? "Saving..." : "Save Attendance"}
              </button>
            </div>
          </div>
        )}

        {activeTab === "Class Schedule" && (
          <div className="classroom-content">
            <div className="classroom-heading">
              <div>
                <h2>Class Schedule</h2>
                <p>Your daily academic timetable.</p>
              </div>
            </div>

            <div className="schedule-list">
              {loading ? (
                <p>Loading timetable from backend...</p>
              ) : (
                timetable.map((item, index) => (
                  <div className="schedule-row" key={item.subject}>
                    <div className="schedule-number">{index + 1}</div>
                    <div className="schedule-details">
                      <strong>{item.subject}</strong>
                      <span>
                        {item.faculty} · {item.room}
                      </span>
                    </div>
                    <div className="schedule-time">
                      <Clock size={15} />
                      {item.time}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "Student Records" && (
          <div className="classroom-content">
            <div className="classroom-heading">
              <div>
                <h2>Student Records</h2>
                <p>
                  Search and view student information and current attendance.
                </p>
              </div>
            </div>

            <div className="student-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search student name or ID..."
              />
            </div>

            <div className="records-list">
              <div className="records-header">
                <span>Student</span>
                <span>Student ID</span>
                <span>Semester</span>
                <span>Status</span>
              </div>

              {loading ? (
                <p>Loading student records...</p>
              ) : (
                filteredStudents.map((student) => (
                  <div className="records-row" key={student.id}>
                    <strong>{student.name}</strong>
                    <span>{student.id}</span>
                    <span>{student.semester}</span>
                    <span
                      className={
                        student.present ? "record-present" : "record-absent"
                      }
                    >
                      {student.present ? "Present" : "Absent"}
                    </span>
                  </div>
                ))
              )}

              {!loading && filteredStudents.length === 0 && (
                <p className="no-students">No students found.</p>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="classroom-note">
        <BookOpen size={22} />
        <div>
          <strong>Classroom learning</strong>
          <p>
            Student information and timetable are loaded from the Java backend.
            Attendance changes are saved to the backend when you select Save
            Attendance.
          </p>
        </div>
      </section>
    </div>
  );
}
