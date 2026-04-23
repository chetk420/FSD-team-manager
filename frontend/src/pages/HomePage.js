import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllMembers } from "../api";

const HomePage = () => {
  const [memberCount, setMemberCount] = useState(0);

  useEffect(() => {
    getAllMembers()
      .then((res) => setMemberCount(res.data.count || 0))
      .catch(() => setMemberCount(0));
  }, []);

  return (
    <div className="container">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-icon">👥</div>
        <h1 className="hero-title">
          Welcome to <span>Team Manager</span>
        </h1>
        <p className="hero-subtitle">
          A Student Team Members Management Application. Add, view, and manage
          your team members all in one place.
        </p>
        <div className="hero-actions">
          <Link to="/add-member" className="btn btn-primary" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
            ➕ Add Member
          </Link>
          <Link to="/members" className="btn btn-outline" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
            👥 View Members
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{memberCount}</div>
          <div className="stat-label">Total Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">🚀</div>
          <div className="stat-label">Team Status: Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">📋</div>
          <div className="stat-label">Full Stack App</div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ marginTop: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1.5rem", textAlign: "center" }}>
          Features
        </h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📝</div>
            <h3 style={{ fontWeight: "700", marginBottom: "0.4rem" }}>Add Members</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Add team members with their name, role, email, and a profile photo.
            </p>
          </div>
          <div className="stat-card">
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>👁️</div>
            <h3 style={{ fontWeight: "700", marginBottom: "0.4rem" }}>View All</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Browse all team members in a clean card layout with quick info.
            </p>
          </div>
          <div className="stat-card">
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
            <h3 style={{ fontWeight: "700", marginBottom: "0.4rem" }}>Member Details</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              View full details of any member including their profile image.
            </p>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div
        style={{
          marginTop: "3rem",
          padding: "1.5rem 2rem",
          background: "var(--card-bg)",
          borderRadius: "var(--radius)",
          boxShadow: "var(--shadow)",
        }}
      >
        <h3 style={{ fontWeight: "700", marginBottom: "1rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Built With
        </h3>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          {["⚛️ React.js", "🟢 Node.js", "🚀 Express", "🍃 MongoDB", "📡 Axios", "🔀 React Router"].map((tech) => (
            <span
              key={tech}
              style={{
                background: "var(--primary-light)",
                color: "var(--primary-dark)",
                padding: "0.4rem 1rem",
                borderRadius: "20px",
                fontWeight: "600",
                fontSize: "0.9rem",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
