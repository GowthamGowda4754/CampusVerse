import { useState } from "react";
import {
  Building2,
  Car,
  Coffee,
  BookOpen,
  GraduationCap,
  Users,
  MapPin,
  ArrowRight,
} from "lucide-react";
import "./VirtualCampus.css";

const buildings = [
  {
    id: "parking",
    name: "Smart Parking",
    icon: Car,
    description: "Manage vehicle parking and check available slots.",
    location: "Campus Entrance",
    status: "Available",
  },
  {
    id: "canteen",
    name: "Smart Canteen",
    icon: Coffee,
    description: "Explore the digital food ordering system.",
    location: "Food Court",
    status: "Available",
  },
  {
    id: "library",
    name: "Digital Library",
    icon: BookOpen,
    description: "Explore books and manage library borrowing.",
    location: "Academic Block",
    status: "Available",
  },
  {
    id: "classroom",
    name: "Smart Classroom",
    icon: GraduationCap,
    description: "Explore classroom and attendance management.",
    location: "Main Building",
    status: "Available",
  },
  {
    id: "admin",
    name: "Administration",
    icon: Building2,
    description: "Explore campus administration services.",
    location: "Admin Block",
    status: "Coming Soon",
  },
  {
    id: "student",
    name: "Student Centre",
    icon: Users,
    description: "Explore student activities and campus services.",
    location: "Student Zone",
    status: "Coming Soon",
  },
];

function VirtualCampus({ onOpenModule }) {
  const [selectedBuilding, setSelectedBuilding] = useState(null);

  const selected = buildings.find(
    (building) => building.id === selectedBuilding,
  );

  return (
    <div className="virtual-campus">
      <div className="campus-heading">
        <div>
          <span className="campus-eyebrow">EXPLORE YOUR CAMPUS</span>
          <h1>Virtual Campus</h1>
          <p>Discover buildings and experience smart campus systems.</p>
        </div>
        <div className="campus-location">
          <MapPin size={17} />
          Smart Campus
        </div>
      </div>

      <div className="campus-banner">
        <div>
          <span>WELCOME TO CAMPUSVERSE</span>
          <h2>Your campus, your experience.</h2>
          <p>Select a building below to explore its services.</p>
        </div>
        <Building2 size={90} strokeWidth={1.2} />
      </div>

      <div className="campus-section-heading">
        <div>
          <h2>Campus Buildings</h2>
          <p>Choose a building to learn more.</p>
        </div>
        <span>{buildings.length} Locations</span>
      </div>

      <div className="building-grid">
        {buildings.map((building) => {
          const Icon = building.icon;

          return (
            <button
              className={`building-card ${
                selectedBuilding === building.id ? "building-selected" : ""
              }`}
              key={building.id}
              onClick={() => setSelectedBuilding(building.id)}
            >
              <div className="building-icon">
                <Icon size={27} />
              </div>

              <span
                className={`building-status ${
                  building.status === "Coming Soon" ? "coming-soon" : ""
                }`}
              >
                {building.status}
              </span>

              <h3>{building.name}</h3>
              <p>{building.description}</p>

              <div className="building-location">
                <MapPin size={14} />
                {building.location}
              </div>

              <div className="building-card-link">
                Explore <ArrowRight size={16} />
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="building-details">
          <div className="building-details-icon">
            <selected.icon size={30} />
          </div>

          <div className="building-details-text">
            <span>SELECTED LOCATION</span>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
          </div>

          {selected.status === "Available" ? (
            <button
              className="building-open-button"
              onClick={() => onOpenModule?.(selected.id)}
            >
              Open Simulator <ArrowRight size={17} />
            </button>
          ) : (
            <span className="coming-label">Coming Soon</span>
          )}
        </div>
      )}
    </div>
  );
}

export default VirtualCampus;
