import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        👥 Team Manager
      </NavLink>
      <ul className="navbar-nav">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
            end
          >
            🏠 Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/add-member"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            ➕ Add Member
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/members"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            👥 View Members
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
