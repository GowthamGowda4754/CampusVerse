import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Map,
  Car,
  Utensils,
  BookOpen,
  GraduationCap,
  Code2,
  BarChart3,
  Bell,
  Search,
  Menu,
  X,
  Clock,
  Users,
  ChevronRight,
  Sparkles,
  MapPin,
  Settings,
  CircleHelp,
  ParkingCircle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import "./App.css";

import VirtualCampus from "./VirtualCampus";
import SmartCanteen from "./SmartCanteen";
import DigitalLibrary from "./DigitalLibrary";
import SmartClassroom from "./SmartClassroom";
import JavaLogicViewer from "./JavaLogicViewer";
import MyProgress from "./MyProgress";

// Navigation menu
const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Virtual Campus", icon: Map },
  { name: "Smart Parking", icon: Car },
  { name: "Smart Canteen", icon: Utensils },
  { name: "Digital Library", icon: BookOpen },
  { name: "Smart Classroom", icon: GraduationCap },
  { name: "Java Logic Viewer", icon: Code2 },
  { name: "My Progress", icon: BarChart3 },
];

// Main application
export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function openPage(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  function openCampusModule(module) {
    const pages = {
      parking: "Smart Parking",
      canteen: "Smart Canteen",
      library: "Digital Library",
      classroom: "Smart Classroom",
    };

    if (pages[module]) {
      openPage(pages[module]);
    }
  }

  return (
    <div className="app-container">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">
            <GraduationCap size={27} />
          </div>

          <div>
            <h2>CampusVerse</h2>
            <span>SMART CAMPUS SIMULATOR</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MAIN MENU</p>

          <nav className="sidebar-nav">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`nav-item ${
                    activePage === item.name ? "active" : ""
                  }`}
                  onClick={() => openPage(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>

                  {activePage === item.name && (
                    <ChevronRight size={17} className="nav-arrow" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <CircleHelp size={20} />
            <div>
              <strong>Need Help?</strong>
              <span>Explore CampusVerse</span>
            </div>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">S</div>

            <div className="profile-info">
              <strong>Student</strong>
              <span>Campus Explorer</span>
            </div>

            <Settings size={18} />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-area">
        {/* Top navigation */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="breadcrumb">CampusVerse /</p>
              <h3>{activePage}</h3>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={17} />
              <input type="text" placeholder="Search campus..." />
              <span>⌘ K</span>
            </div>

            <button className="notification-button">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <div className="topbar-avatar">S</div>
          </div>
        </header>

        {/* Page content */}
        <div className="page-content">
          {activePage === "Dashboard" && <Dashboard openPage={openPage} />}

          {activePage === "Virtual Campus" && (
            <VirtualCampus onOpenModule={openCampusModule} />
          )}

          {activePage === "Smart Parking" && <SmartParking />}

          {activePage === "Smart Canteen" && <SmartCanteen />}

          {activePage === "Digital Library" && <DigitalLibrary />}

          {activePage === "Smart Classroom" && <SmartClassroom />}

          {activePage === "Java Logic Viewer" && <JavaLogicViewer />}

          {activePage === "My Progress" && <MyProgress />}
        </div>
      </main>
    </div>
  );
}

// ===================================
// DASHBOARD PAGE
// ===================================

function Dashboard({ openPage }) {
  const modules = [
    {
      title: "Virtual Campus",
      description: "Explore your interactive college campus.",
      icon: Map,
      color: "purple",
      page: "Virtual Campus",
    },
    {
      title: "Smart Parking",
      description: "Manage vehicles and parking spaces.",
      icon: Car,
      color: "blue",
      page: "Smart Parking",
    },
    {
      title: "Smart Canteen",
      description: "Explore food, manage cart and place orders.",
      icon: Utensils,
      color: "orange",
      page: "Smart Canteen",
    },
    {
      title: "Digital Library",
      description: "Borrow books and manage returns.",
      icon: BookOpen,
      color: "green",
      page: "Digital Library",
    },
    {
      title: "Smart Classroom",
      description: "Manage attendance and class schedules.",
      icon: GraduationCap,
      color: "pink",
      page: "Smart Classroom",
    },
    {
      title: "Java Logic Viewer",
      description: "Understand Java through practical examples.",
      icon: Code2,
      color: "cyan",
      page: "Java Logic Viewer",
    },
  ];

  return (
    <div className="dashboard">
      {/* Welcome section */}
      <section className="welcome-section">
        <div>
          <span className="welcome-tag">
            <Sparkles size={15} /> YOUR DIGITAL CAMPUS
          </span>

          <h1>
            Welcome to <span>CampusVerse</span>
          </h1>

          <p>
            Experience real life. Understand Java. Build smart systems. Explore
            your virtual campus and learn how technology works behind everyday
            college activities.
          </p>

          <button
            className="primary-button"
            onClick={() => openPage("Virtual Campus")}
          >
            Explore Campus <ChevronRight size={18} />
          </button>
        </div>

        <div className="welcome-illustration">
          <div className="illustration-circle">
            <GraduationCap size={85} />
          </div>

          <div className="floating-icon icon-one">
            <Code2 size={24} />
          </div>

          <div className="floating-icon icon-two">
            <MapPin size={24} />
          </div>

          <div className="floating-icon icon-three">
            <Sparkles size={24} />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-grid">
        <StatCard
          icon={Map}
          label="Campus Modules"
          value="8"
          note="Learning areas"
          color="purple"
        />

        <StatCard
          icon={Users}
          label="Campus Students"
          value="8"
          note="Sample student records"
          color="blue"
        />

        <StatCard
          icon={ParkingCircle}
          label="Parking Slots"
          value="6"
          note="A1 to A6"
          color="orange"
        />

        <StatCard
          icon={CheckCircle}
          label="Active Systems"
          value="6"
          note="Interactive modules"
          color="green"
        />
      </section>

      {/* Modules */}
      <section className="modules-section">
        <div className="section-heading">
          <div>
            <h2>Explore Campus Modules</h2>
            <p>Choose a system and experience how it works.</p>
          </div>

          <span className="section-count">6 MODULES</span>
        </div>

        <div className="modules-grid">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <button
                className="module-card"
                key={module.title}
                onClick={() => openPage(module.page)}
              >
                <div className={`module-icon ${module.color}`}>
                  <Icon size={25} />
                </div>

                <div className="module-card-content">
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                </div>

                <div className="module-card-arrow">
                  <ChevronRight size={20} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Java learning section */}
      <section className="java-learning-card">
        <div className="java-learning-icon">
          <Code2 size={30} />
        </div>

        <div className="java-learning-content">
          <span>LEARN WHILE YOU EXPLORE</span>
          <h2>Java Behind the Action</h2>

          <p>
            Discover how Java programming concepts power real-world campus
            operations through practical examples.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={() => openPage("Java Logic Viewer")}
        >
          Explore Java Logic <ChevronRight size={17} />
        </button>
      </section>

      {/* Quick information */}
      <section className="quick-info-grid">
        <div className="quick-info-card">
          <div className="quick-info-heading">
            <Clock size={20} />
            <h3>Campus Experience</h3>
          </div>

          <p>
            Explore different campus systems and understand their real-world
            applications.
          </p>
        </div>

        <div className="quick-info-card">
          <div className="quick-info-heading">
            <AlertCircle size={20} />
            <h3>Learning Reminder</h3>
          </div>

          <p>
            Try each simulator and understand the programming concepts behind
            its operations.
          </p>
        </div>
      </section>
    </div>
  );
}

// ===================================
// DASHBOARD STATISTICS CARD
// ===================================

function StatCard({ icon: Icon, label, value, note, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={22} />
      </div>

      <div className="stat-details">
        <p>{label}</p>
        <h2>{value}</h2>
        <span>{note}</span>
      </div>
    </div>
  );
}

// ===================================
// SMART PARKING - JAVA BACKEND
// ===================================

function SmartParking() {
  const API_URL = "http://localhost:8080/api/parking";

  const [slots, setSlots] = useState([]);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const occupied = slots.filter((slot) => !slot.available).length;
  const available = slots.length - occupied;

  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  // Fetch parking slots from Java backend
  async function loadSlots() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load parking slots.");
      }

      const data = await response.json();
      setSlots(data);
      return true;
    } catch (error) {
      showMessage(
        "Cannot connect to Java backend. Make sure the Java server is running.",
        "error",
      );
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Load parking slots when page opens
  useEffect(() => {
    loadSlots();
  }, []);

  // Park vehicle using Java API
  async function parkVehicle() {
    const number = vehicleNumber.trim().toUpperCase();

    if (!number) {
      showMessage("Please enter a vehicle number.", "error");
      return;
    }

    setProcessing(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/park`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vehicleNumber: number,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to park vehicle.");
      }

      await loadSlots();

      setVehicleNumber("");

      showMessage(
        `${result.message} Assigned slot: ${result.slot.id}.`,
        "success",
      );
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setProcessing(false);
    }
  }

  // Remove vehicle using Java API
  async function removeVehicle(slotId) {
    const selectedSlot = slots.find((slot) => slot.id === slotId);

    if (!selectedSlot || selectedSlot.available) {
      return;
    }

    setProcessing(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${slotId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to remove vehicle.");
      }

      await loadSlots();

      showMessage(
        `Vehicle ${selectedSlot.vehicleNumber} exited from slot ${slotId}.`,
        "success",
      );
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="module-page">
      <div className="module-page-heading">
        <div>
          <span className="welcome-tag">CAMPUS MANAGEMENT</span>
          <h1>Smart Parking</h1>
          <p>Manage vehicle entry, parking slots and vehicle exit.</p>
        </div>
      </div>

      <div className="parking-stats">
        <StatCard
          icon={ParkingCircle}
          label="Total Slots"
          value={slots.length}
          note="Campus parking"
          color="purple"
        />

        <StatCard
          icon={CheckCircle}
          label="Available"
          value={available}
          note="Empty spaces"
          color="green"
        />

        <StatCard
          icon={Car}
          label="Occupied"
          value={occupied}
          note="Parked vehicles"
          color="orange"
        />
      </div>

      <div className="parking-layout">
        <section className="parking-panel">
          <h2>Vehicle Entry</h2>
          <p>Enter the vehicle number to find an available slot.</p>

          <div className="parking-input-row">
            <input
              type="text"
              placeholder="Example: KA01AB1234"
              value={vehicleNumber}
              onChange={(event) => setVehicleNumber(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") parkVehicle();
              }}
              disabled={processing}
            />

            <button
              className="primary-button"
              onClick={parkVehicle}
              disabled={processing || loading}
            >
              {processing ? "Please wait..." : "Park Vehicle"}
            </button>
          </div>

          {message && (
            <div className={`parking-message ${messageType}`}>{message}</div>
          )}

          {loading && <p>Loading parking information from Java...</p>}
        </section>

        <section className="parking-panel">
          <div className="section-heading">
            <div>
              <h2>Parking Area</h2>
              <p>Select an occupied slot to remove its vehicle.</p>
            </div>
          </div>

          <div className="parking-slots">
            {slots.map((slot) => (
              <button
                key={slot.id}
                className={`parking-slot ${
                  !slot.available ? "occupied" : "available"
                }`}
                onClick={() => removeVehicle(slot.id)}
                disabled={slot.available || processing}
                title={
                  !slot.available
                    ? "Click to remove vehicle"
                    : "Available parking slot"
                }
              >
                <Car size={27} />
                <strong>{slot.id}</strong>
                <span>{slot.vehicleNumber || "Available"}</span>
              </button>
            ))}
          </div>

          {!loading && slots.length === 0 && (
            <p>No parking slots received from the Java backend.</p>
          )}

          <button
            className="secondary-button"
            onClick={loadSlots}
            disabled={loading || processing}
            style={{ marginTop: "16px" }}
          >
            Refresh Parking Slots
          </button>
        </section>
      </div>
    </div>
  );
}
