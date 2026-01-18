// App.js
import './App.css'
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./Components/Welcome";
import CreateWallet from "./Components/CreateWallet";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create-wallet" element={<CreateWallet />} />
        
      </Routes>
    </Router>
  );
}

export default App;