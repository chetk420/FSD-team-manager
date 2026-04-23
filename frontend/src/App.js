import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import AddMemberPage from "./pages/AddMemberPage";
import ViewMembersPage from "./pages/ViewMembersPage";
import MemberDetailsPage from "./pages/MemberDetailsPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-member" element={<AddMemberPage />} />
        <Route path="/members" element={<ViewMembersPage />} />
        <Route path="/members/:id" element={<MemberDetailsPage />} />
        <Route
          path="*"
          element={
            <div className="container" style={{ textAlign: "center", paddingTop: "4rem" }}>
              <div style={{ fontSize: "5rem" }}>404</div>
              <h2>Page Not Found</h2>
              <p style={{ color: "var(--text-muted)", margin: "1rem 0 2rem" }}>
                The page you're looking for doesn't exist.
              </p>
              <a href="/" className="btn btn-primary">
                Go Home
              </a>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
