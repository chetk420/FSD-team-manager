const Member = require("../models/Member");
const fs = require("fs");
const path = require("path");

// GET /api/members - Get all members
const getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: members.length, data: members });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};

// GET /api/members/:id - Get single member by ID
const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }
    res.status(200).json({ success: true, data: member });
  } catch (error) {
    if (error.kind === "ObjectId") {
      return res.status(400).json({ success: false, message: "Invalid member ID" });
    }
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};

// POST /api/members - Add a new member
const addMember = async (req, res) => {
  try {
    const { name, role, email, phone, department, bio } = req.body;

    // Validate required fields
    if (!name || !role || !email) {
      return res.status(400).json({
        success: false,
        message: "Name, role, and email are required fields",
      });
    }

    const memberData = { name, role, email, phone, department, bio };

    // If image was uploaded, store the filename
    if (req.file) {
      memberData.image = req.file.filename;
    }

    const member = await Member.create(memberData);
    res.status(201).json({ success: true, message: "Member added successfully", data: member });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "A member with this email already exists" });
    }
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};

// PUT /api/members/:id - Update a member
const updateMember = async (req, res) => {
  try {
    const { name, role, email, phone, department, bio } = req.body;
    const updateData = { name, role, email, phone, department, bio };

    if (req.file) {
      // Remove old image if it exists
      const existing = await Member.findById(req.params.id);
      if (existing && existing.image) {
        const oldPath = path.join(__dirname, "../uploads", existing.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updateData.image = req.file.filename;
    }

    const member = await Member.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    res.status(200).json({ success: true, message: "Member updated successfully", data: member });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};

// DELETE /api/members/:id - Delete a member
const deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    // Remove associated image file
    if (member.image) {
      const imgPath = path.join(__dirname, "../uploads", member.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await Member.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};

module.exports = { getAllMembers, getMemberById, addMember, updateMember, deleteMember };
