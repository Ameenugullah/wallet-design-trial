// Welcome.js
import React from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
    const navigate = useNavigate();
  return (
    <div className="container">
      <h1>Welcome to Lalita</h1>
        <button onClick={() => navigate("/home")}>Go to Home</button>
        <button onClick={() => navigate("/create-wallet")}>Create Wallet</button>
        
    </div>
  );
}

export default Welcome;