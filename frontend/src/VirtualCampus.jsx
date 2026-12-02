import API_BASE_URL from "./api";
import { useEffect, useState } from "react";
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

const API_URL = `${API_BASE_URL}/api/virtual-campus`;

const buildingIcons = {
  parking: Car,
  canteen: Coffee,
  library: BookOpen,
  classroom: GraduationCap,
  admin: Building2,
  student: Users,
};

function VirtualCampus({ onOpenModule }) {
  const [buildings, setBuildings] = useState([]);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState("");

  // Load campus buildings from the Java backend.
  useEffect(() => {
    const loadBuildings = async () => {
      try {
        const response = await fetch(`${API_URL}/buildings`);

        if (!response.ok) {
          throw new Error("Unable to load campus buildings.");
        }

        const data = await response.json();
        setBuildings(data);
        setError("");
      } catch (err) {
        setError(err.message || "Could not connect to the backend.");
      } finally {
        setLoading(false);
      }
    };

    loadBuildings();
  }, []);

  const selected = buildings.find(
    (building) => building.id === selectedBuilding
  );

  const SelectedIcon = selected
    ? buildingIcons[selected.id] || Building2
    : Building2;

  // Record exploration before opening the selected simulator.
  const handleOpenModule = async () => {
    if (!selected || opening) return;

    try {
      setOpening(true);
      setError("");

      const response = await fetch(
        `${API_URL}/explore/${selected.id}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to open this building.");
      }

      onOpenModule?.(selected.id);
    } catch (err) {
      setError(err.message || "Could not record your exploration.");
    } finally {
      setOpening(false);
    }
  };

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

      {loading && <p>Loading campus buildings...</p>}

      {error && (
        <p role="alert" style={{ color: "#d94848", margin: "12px 0" }}>
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="building-grid">
          {buildings.map((building) => {
            const Icon = buildingIcons[building.id] || Building2;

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
      )}

      {selected && (
        <div className="building-details">
          <div className="building-details-icon">
            <SelectedIcon size={30} />
          </div>

          <div className="building-details-text">
            <span>SELECTED LOCATION</span>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
          </div>

          {selected.status === "Available" ? (
            <button
              className="building-open-button"
              onClick={handleOpenModule}
              disabled={opening}
            >
              {opening ? "Opening..." : "Open Simulator"}
              {!opening && <ArrowRight size={17} />}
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
