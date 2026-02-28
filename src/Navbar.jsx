import React from "react";
import { NavLink } from "react-router-dom";
import logo from "./graduation-cap.png";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav>
      <div className="logo-container">
        <img src={logo} style={{ background: "linear-gradient(135deg, #fcfcfc, #aeebfc)", borderRadius:"5px"}}alt="Graduation Cap" className="logo" />
        <span className="brand">ScholarAl</span>
      </div>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/eligibility">Check Eligibility</NavLink></li>
        <li><NavLink to="/compare">Compare</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
      </ul>
    </nav>
  );
}