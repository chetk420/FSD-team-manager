import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getMemberById, deleteMember, getImageUrl } from "../api";

const MemberDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getMemberById(id)
      .then((res) => {
        setMember(res.data.data);
        setError("");
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setError("Member not found.");
        } else {
          setError("Failed to load member details. Make sure the backend is running.");
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to remove "${member.name}" from the team?`)) return;
    setDeleting(true);
    try {
      await deleteMember(id);
      navigate("/members", { replace: true });
    } catch {
      setError("Failed to delete member. Please try again.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-wrapper">
          <div className="spinner" />
          <p>Loading member details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <Link to="/members" className="back-link">← Back to Members</Link>
        <div className="alert alert-error">{error}</div>
        <Link to="/members" className="btn btn-primary">View All Members</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/members" className="back-link">← Back to Members</Link>
      <h1 className="page-title" style={{ marginBottom: "1.5rem" }}>Member Details</h1>

      <div className="detail-card">
        {/* Header */}
        <div className="detail-header">
          {member.image ? (
            <img
              src={getImageUrl(member.image)}
              alt={member.name}
              className="detail-avatar"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className="detail-avatar-placeholder"
            style={{ display: member.image ? "none" : "flex" }}
          >
            👤
          </div>
          <div className="detail-header-info">
            <h2 className="detail-name">{member.name}</h2>
            <span className="detail-role-badge">{member.role}</span>
          </div>
        </div>

        {/* Body */}
        <div className="detail-body">
          <div className="detail-row">
            <span className="detail-label">📧 Email</span>
            <span className="detail-value">
              <a href={`mailto:${member.email}`} style={{ color: "var(--primary)" }}>
                {member.email}
              </a>
            </span>
          </div>

          {member.phone && (
            <div className="detail-row">
              <span className="detail-label">📞 Phone</span>
              <span className="detail-value">{member.phone}</span>
            </div>
          )}

          {member.department && (
            <div className="detail-row">
              <span className="detail-label">🏛️ Department</span>
              <span className="detail-value">{member.department}</span>
            </div>
          )}

          {member.bio && (
            <div className="detail-row">
              <span className="detail-label">📝 Bio</span>
              <span className="detail-value" style={{ whiteSpace: "pre-wrap" }}>
                {member.bio}
              </span>
            </div>
          )}

          <div className="detail-row">
            <span className="detail-label">🆔 Member ID</span>
            <span className="detail-value" style={{ fontFamily: "monospace", fontSize: "0.85rem", color: "var(--text-muted)" }}>
              {member._id}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">📅 Joined</span>
            <span className="detail-value">
              {new Date(member.createdAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="detail-actions">
          <Link to="/members" className="btn btn-outline">
            ← All Members
          </Link>
          <Link to="/add-member" className="btn btn-secondary">
            ➕ Add New Member
          </Link>
          <button
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting}
            style={{ marginLeft: "auto" }}
          >
            {deleting ? "Deleting..." : "🗑️ Remove Member"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemberDetailsPage;
