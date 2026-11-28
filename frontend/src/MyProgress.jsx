import { useEffect, useState } from "react";
import {
  Trophy,
  Target,
  BookOpen,
  Code2,
  Map,
  Car,
  Utensils,
  Library,
  GraduationCap,
  Building2,
  CheckCircle2,
  Lock,
  RotateCcw,
  TrendingUp,
  Clock,
  Award,
} from "lucide-react";

import "./MyProgress.css";

const campusModules = [
  {
    id: "virtual-campus",
    name: "Virtual Campus",
    description: "Explore the virtual college campus.",
    icon: Map,
  },
  {
    id: "parking",
    name: "Smart Parking",
    description: "Learn how campus parking works.",
    icon: Car,
  },
  {
    id: "canteen",
    name: "Smart Canteen",
    description: "Explore food ordering and billing.",
    icon: Utensils,
  },
  {
    id: "library",
    name: "Digital Library",
    description: "Learn borrowing and fine calculation.",
    icon: Library,
  },
  {
    id: "classroom",
    name: "Smart Classroom",
    description: "Explore attendance and class schedules.",
    icon: GraduationCap,
  },
  {
    id: "campus-systems",
    name: "Campus Systems",
    description: "Understand connected campus services.",
    icon: Building2,
  },
];

const javaConcepts = [
  {
    id: "classes",
    name: "Classes and Objects",
    description: "Understand classes, objects and constructors.",
    icon: Code2,
  },
  {
    id: "encapsulation",
    name: "Encapsulation",
    description: "Learn data hiding and access methods.",
    icon: Lock,
  },
  {
    id: "inheritance",
    name: "Inheritance",
    description: "Understand parent and child classes.",
    icon: Building2,
  },
  {
    id: "polymorphism",
    name: "Polymorphism",
    description: "Learn method overloading and overriding.",
    icon: TrendingUp,
  },
  {
    id: "arrays",
    name: "Arrays",
    description: "Understand storing multiple values.",
    icon: BookOpen,
  },
  {
    id: "collections",
    name: "Collections",
    description: "Learn how Java collections work.",
    icon: Library,
  },
];

const STORAGE_KEY = "campusverse-progress-v1";

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      campus: Array.isArray(saved?.campus) ? saved.campus : [],
      java: Array.isArray(saved?.java) ? saved.java : [],
      activity: Array.isArray(saved?.activity) ? saved.activity : [],
    };
  } catch {
    return { campus: [], java: [], activity: [] };
  }
}

export default function MyProgress() {
  const [progress, setProgress] = useState(readProgress);
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const campusCompleted = progress.campus.length;
  const javaCompleted = progress.java.length;
  const totalCompleted = campusCompleted + javaCompleted;
  const totalItems = campusModules.length + javaConcepts.length;
  const percentage = Math.round((totalCompleted / totalItems) * 100);

  const toggleComplete = (type, item) => {
    const isCompleted = progress[type].includes(item.id);

    setProgress((previous) => ({
      ...previous,
      [type]: isCompleted
        ? previous[type].filter((id) => id !== item.id)
        : [...previous[type], item.id],
      activity: isCompleted
        ? previous.activity
        : [
            {
              id: `${type}-${item.id}-${Date.now()}`,
              name: item.name,
              type: type === "campus" ? "Campus module" : "Java concept",
              date: new Date().toISOString(),
            },
            ...previous.activity,
          ],
    }));
  };

  const resetProgress = () => {
    if (window.confirm("Are you sure you want to reset all your progress?")) {
      setProgress({ campus: [], java: [], activity: [] });
    }
  };

  const achievements = [
    {
      id: "first-campus",
      title: "Campus Explorer",
      description: "Complete your first campus module.",
      unlocked: campusCompleted >= 1,
    },
    {
      id: "three-campus",
      title: "Campus Explorer Pro",
      description: "Complete three campus modules.",
      unlocked: campusCompleted >= 3,
    },
    {
      id: "all-campus",
      title: "Campus Master",
      description: "Complete all six campus modules.",
      unlocked: campusCompleted >= 6,
    },
    {
      id: "first-java",
      title: "Java Beginner",
      description: "Complete your first Java concept.",
      unlocked: javaCompleted >= 1,
    },
    {
      id: "three-java",
      title: "Java Learner",
      description: "Complete three Java concepts.",
      unlocked: javaCompleted >= 3,
    },
    {
      id: "all-java",
      title: "Java Master",
      description: "Complete all six Java concepts.",
      unlocked: javaCompleted >= 6,
    },
  ];

  const unlockedAchievements = achievements.filter(
    (item) => item.unlocked,
  ).length;

  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    const count = progress.activity.filter((entry) => {
      const activityDate = new Date(entry.date);
      return (
        activityDate.getFullYear() === date.getFullYear() &&
        activityDate.getMonth() === date.getMonth() &&
        activityDate.getDate() === date.getDate()
      );
    }).length;

    return {
      label: date.toLocaleDateString("en", { weekday: "short" }),
      count,
    };
  });

  const renderLearningCards = (items, type) => (
    <div className="learning-card-grid">
      {items.map((item) => {
        const Icon = item.icon;
        const completed = progress[type].includes(item.id);

        return (
          <div className="learning-progress-card" key={item.id}>
            <div className="learning-card-top">
              <div className="progress-learning-icon">
                <Icon size={23} />
              </div>
              {completed ? (
                <span className="progress-completed-label">
                  <CheckCircle2 size={15} /> Completed
                </span>
              ) : (
                <span className="progress-pending-label">In progress</span>
              )}
            </div>

            <h3>{item.name}</h3>
            <p>{item.description}</p>

            <button
              className="progress-complete-button"
              onClick={() => toggleComplete(type, item)}
            >
              {completed ? "Mark as incomplete" : "Mark as completed"}
            </button>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="progress-page">
      <div className="progress-heading">
        <div>
          <span className="progress-eyebrow">YOUR LEARNING JOURNEY</span>
          <h1>My Progress</h1>
          <p>Track your campus exploration and Java learning achievements.</p>
        </div>

        <button className="progress-reset-button" onClick={resetProgress}>
          <RotateCcw size={16} /> Reset Progress
        </button>
      </div>

      <section className="progress-hero">
        <div className="progress-hero-content">
          <span>YOUR OVERALL PROGRESS</span>
          <h2>Keep learning. Keep growing!</h2>
          <p>
            You have completed {totalCompleted} out of {totalItems} learning
            activities.
          </p>
        </div>

        <div
          className="progress-hero-circle"
          style={{
            background: `conic-gradient(#ff9a61 ${percentage}%, rgba(255,255,255,.2) ${percentage}%)`,
          }}
        >
          <div>
            <strong>{percentage}%</strong>
            <span>Completed</span>
          </div>
        </div>
      </section>

      <div className="progress-stat-grid">
        <div className="progress-stat-card">
          <Map size={23} />
          <span>Campus Modules</span>
          <strong>{campusCompleted}/6</strong>
        </div>
        <div className="progress-stat-card">
          <Code2 size={23} />
          <span>Java Concepts</span>
          <strong>{javaCompleted}/6</strong>
        </div>
        <div className="progress-stat-card">
          <Trophy size={23} />
          <span>Achievements</span>
          <strong>{unlockedAchievements}/6</strong>
        </div>
        <div className="progress-stat-card">
          <Target size={23} />
          <span>Activities Done</span>
          <strong>{totalCompleted}/12</strong>
        </div>
      </div>

      <div className="progress-tabs">
        {["Overview", "Campus Learning", "Java Learning", "Achievements"].map(
          (tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ),
        )}
      </div>

      {activeTab === "Overview" && (
        <>
          <div className="progress-content-grid">
            <section className="progress-panel">
              <h2>Learning Summary</h2>
              <p>Your completion across both learning areas.</p>

              <div className="summary-progress-item">
                <div>
                  <span>Campus Learning</span>
                  <strong>{campusCompleted}/6</strong>
                </div>
                <div className="summary-progress-track">
                  <div style={{ width: `${(campusCompleted / 6) * 100}%` }} />
                </div>
              </div>

              <div className="summary-progress-item">
                <div>
                  <span>Java Learning</span>
                  <strong>{javaCompleted}/6</strong>
                </div>
                <div className="summary-progress-track">
                  <div style={{ width: `${(javaCompleted / 6) * 100}%` }} />
                </div>
              </div>
            </section>

            <section className="progress-panel weekly-chart">
              <h2>Weekly Activity</h2>
              <p>Your completed activities over the last seven days.</p>
              <div className="weekly-chart-bars">
                {lastSevenDays.map((day) => (
                  <div className="weekly-chart-column" key={day.label}>
                    <strong>{day.count}</strong>
                    <div className="weekly-chart-track">
                      <div
                        style={{
                          height: `${day.count === 0 ? 3 : Math.min(day.count * 25, 100)}%`,
                        }}
                      />
                    </div>
                    <span>{day.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="progress-panel recent-activity-panel">
            <h2>Recent Activity</h2>
            {progress.activity.length === 0 ? (
              <p>
                No activity yet. Complete a learning activity to see it here.
              </p>
            ) : (
              <div className="activity-list">
                {progress.activity.slice(0, 6).map((entry) => (
                  <div className="activity-item" key={entry.id}>
                    <CheckCircle2 size={19} />
                    <div>
                      <strong>{entry.name}</strong>
                      <span>
                        {entry.type} · {new Date(entry.date).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {activeTab === "Campus Learning" && (
        <section className="progress-panel">
          <h2>Campus Learning</h2>
          <p>Mark each campus module as completed after exploring it.</p>
          {renderLearningCards(campusModules, "campus")}
        </section>
      )}

      {activeTab === "Java Learning" && (
        <section className="progress-panel">
          <h2>Java Learning</h2>
          <p>Mark a Java concept as completed after understanding it.</p>
          {renderLearningCards(javaConcepts, "java")}
        </section>
      )}

      {activeTab === "Achievements" && (
        <section className="progress-panel">
          <h2>Your Achievements</h2>
          <p>Unlock achievements as you complete learning activities.</p>
          <div className="achievement-grid">
            {achievements.map((item) => (
              <div className="achievement-card" key={item.id}>
                <div className="achievement-icon">
                  {item.unlocked ? <Award size={25} /> : <Lock size={25} />}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.unlocked ? "Unlocked" : "Locked"}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="progress-footer-note">
        <Clock size={17} />
        Your progress is saved in this browser. It is not yet connected to the
        Java backend.
      </div>
    </div>
  );
}
