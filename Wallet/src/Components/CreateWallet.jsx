import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateWallet() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  // Added missing errors state
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Added missing handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Added simple validation function to prevent "validate is not defined" error
  const validate = () => {
    let newErrors = {};
    if (formData.password.length < 6) newErrors.password = "Password too short";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save user data
    localStorage.setItem("userData", JSON.stringify(formData));

    // Redirect to Home page with state
    navigate("/home", { state: formData });

    // Optional: Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
    });
  }; // Fixed syntax error here

  return (
    <div className="container" style={{ textAlign: 'center' }}>
      <h1>Create Wallet</h1>
      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>First Name:</label><br />
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Last Name:</label><br />
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label><br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Phone Number:</label><br />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && <p style={{color: 'red'}}>{errors.password}</p>}
        </div>

        <button type="submit">Register Wallet</button>
      </form>
    </div>
  );
}

export default CreateWallet;
