const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const {
  getAllMembers,
  getMemberById,
  addMember,
  updateMember,
  deleteMember,
} = require("../controllers/memberController");

// GET /api/members - All members
router.get("/members", getAllMembers);

// GET /api/members/:id - Single member
router.get("/members/:id", getMemberById);

// POST /api/members - Add new member (with optional image upload)
router.post("/members", upload.single("image"), addMember);

// PUT /api/members/:id - Update member
router.put("/members/:id", upload.single("image"), updateMember);

// DELETE /api/members/:id - Delete member
router.delete("/members/:id", deleteMember);

module.exports = router;
