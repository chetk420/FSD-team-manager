import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getAllMembers = () => API.get("/members");
export const getMemberById = (id) => API.get(`/members/${id}`);
export const addMember = (formData) =>
  API.post("/members", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateMember = (id, formData) =>
  API.put(`/members/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteMember = (id) => API.delete(`/members/${id}`);

export const getImageUrl = (filename) => {
  if (!filename) return null;
  return `http://localhost:5000/uploads/${filename}`;
};

export default API;
