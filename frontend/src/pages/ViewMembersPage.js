import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllMembers, deleteMember, getImageUrl } from "../api";

const ViewMembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchMembers = () => {
    setLoading(true);
    getAllMembers()
      .then((res) => {
        setMembers(res.data.data || []);
        setError("");
      })
      .catch(() => setError("Failed to load members. Make sure the backend is running."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from the team?`)) return;
    setDeletingId(id);
    try {
      await deleteMember(id);
      setMembers((prev) => prev.filter((m) => m._id !== id));
      setSuccessMsg(`✅ "${name}" has been removed.`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch {
      setError("Failed to delete member. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
        <div>
          <h1 className="page-title">Team Members</h1>
          <p className="page-subtitle">
            {members.length} member{members.length !== 1 ? "s" : ""} in the team
          </p>
        </div>
        <Link to="/add-member" className="btn btn-primary">
          ➕ Add Member
        </Link>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="loading-wrapper">
          <div className="spinner" />
          <p>Loading members...</p>
        </div>
      ) : members.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3>No members yet</h3>
          <p>Start by adding your first team member.</p>
          <Link to="/add-member" className="btn btn-primary" style={{ marginTop: "1rem" }}>
            ➕ Add First Member
          </Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map((member) => (
            <div key={member._id} className="member-card">
              {member.image ? (
                <img
                  src={getImageUrl(member.image)}
                  alt={member.name}
                  className="member-card-image"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
              ) : null}
              <div
                className="member-card-placeholder"
                style={{ display: member.image ? "none" : "flex" }}
              >
                👤
              </div>
              <div className="member-card-body">
                <h3 className="member-card-name">{member.name}</h3>
                <span className="member-card-role">{member.role}</span>
                <p className="member-card-email">📧 {member.email}</p>
                {member.department && (
                  <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                    🏛️ {member.department}
                  </p>
                )}
                <div className="member-card-actions">
                  <Link
                    to={`/members/${member._id}`}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                  >
                    View Details
                  </Link>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(member._id, member.name)}
                    disabled={deletingId === member._id}
                  >
                    {deletingId === member._id ? "..." : "🗑️"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewMembersPage;
