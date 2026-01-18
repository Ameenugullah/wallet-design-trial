// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My Lalita App</h2>
      <div className="nav-links">
        <Link to="/">Welcome</Link>
        <Link to="/home">Home</Link>
        <Link to="/create-wallet">Create Wallet</Link>
      </div>
    </nav>
  );
}

export default Navbar;