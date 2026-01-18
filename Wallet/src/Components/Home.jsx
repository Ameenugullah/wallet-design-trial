// src/components/Home.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state || JSON.parse(localStorage.getItem("userData"));

  const handleLogout = () => {
    localStorage.removeItem("userData");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {user ? (
        <>
          <header className="dashboard-header">
            <h1>Welcome back, {user.firstName} 👋</h1>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </header>

          <div className="dashboard-content">
            {/* Profile Card */}
            <div className="card profile-card">
              <h2>Profile</h2>
              <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
            </div>

            {/* Quick Actions */}
            <div className="card actions-card">
              <h2>Quick Actions</h2>
              <div className="actions">
                <button onClick={() => navigate("/create-wallet")}>Create Wallet</button>
                <button>Transactions</button>
                <button>Settings</button>
              </div>
            </div>

            {/* Stats Section */}
            <div className="card stats-card">
              <h2>Wallet Stats</h2>
              <p><strong>Balance:</strong> $0.00</p>
              <p><strong>Recent Activity:</strong> No transactions yet</p>
            </div>
          </div>
        </>
      ) : (
        <div className="container">
          <h1>Welcome to Your Wallet Dashboard</h1>
          <p>No user data found. Please register first.</p>
        </div>
      )}
    </div>
  );
}

export default Home;