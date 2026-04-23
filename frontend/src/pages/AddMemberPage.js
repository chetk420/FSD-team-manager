import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addMember } from "../api";

const initialForm = {
  name: "",
  role: "",
  email: "",
  phone: "",
  department: "",
  bio: "",
};

const AddMemberPage = () => {
  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.role.trim()) newErrors.role = "Role is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (form.phone && !/^\d{10,15}$/.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid phone number (10–15 digits)";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/jpg"];
    if (!validTypes.includes(file.type)) {
      setErrors({ ...errors, image: "Only image files (jpg, png, gif, webp) are allowed" });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors({ ...errors, image: "Image must be less than 5MB" });
      return;
    }
    setImageFile(file);
    setErrors({ ...errors, image: "" });
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (imageFile) formData.append("image", imageFile);

    try {
      await addMember(formData);
      setSuccessMsg("✅ Member added successfully! Redirecting...");
      setTimeout(() => navigate("/members"), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to add member. Please try again.";
      setErrorMsg("❌ " + msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to Home</Link>
      <h1 className="page-title">Add New Member</h1>
      <p className="page-subtitle">Fill in the details to add a new team member.</p>

      <div className="form-card">
        {successMsg && <div className="alert alert-success">{successMsg}</div>}
        {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          <div className="form-group">
            <label className="form-label">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              name="name"
              className={`form-control ${errors.name ? "error" : ""}`}
              placeholder="e.g. Arjun Kumar"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          {/* Role */}
          <div className="form-group">
            <label className="form-label">
              Role <span className="required">*</span>
            </label>
            <input
              type="text"
              name="role"
              className={`form-control ${errors.role ? "error" : ""}`}
              placeholder="e.g. Frontend Developer"
              value={form.role}
              onChange={handleChange}
            />
            {errors.role && <p className="form-error">{errors.role}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">
              Email <span className="required">*</span>
            </label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? "error" : ""}`}
              placeholder="e.g. arjun@example.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              name="phone"
              className={`form-control ${errors.phone ? "error" : ""}`}
              placeholder="e.g. 9876543210"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>

          {/* Department */}
          <div className="form-group">
            <label className="form-label">Department</label>
            <input
              type="text"
              name="department"
              className="form-control"
              placeholder="e.g. Computer Science"
              value={form.department}
              onChange={handleChange}
            />
          </div>

          {/* Bio */}
          <div className="form-group">
            <label className="form-label">Bio / About</label>
            <textarea
              name="bio"
              className="form-control"
              placeholder="Brief description about the member..."
              value={form.bio}
              onChange={handleChange}
            />
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label className="form-label">Profile Photo</label>
            <div
              className="file-upload-area"
              onClick={() => fileInputRef.current.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageChange}
              />
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📷</div>
              <p style={{ fontWeight: "600", color: "var(--text)" }}>
                Click to upload a photo
              </p>
              <p className="form-hint">JPG, PNG, GIF or WEBP. Max 5MB.</p>
            </div>
            {errors.image && <p className="form-error">{errors.image}</p>}
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
                <p className="form-hint" style={{ marginTop: "0.4rem" }}>
                  {imageFile?.name}
                </p>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ flex: 1 }}>
              {submitting ? "Adding..." : "➕ Add Member"}
            </button>
            <Link to="/members" className="btn btn-outline">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMemberPage;
