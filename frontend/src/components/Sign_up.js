import React, { useState } from "react";
import axios from "axios";
import { Snackbar, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [registerForm, setRegisterForm] = useState({
    firstName: "",
    lastName: "",
    CIN: "",
    email: "",
    institutionName: "",
    speciality: "",
    role: "", // Role: Student or Teacher
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm({ ...registerForm, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setServerError("");
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Client-side validation
    if (!registerForm.firstName) newErrors.firstName = "First name is required.";
    if (!registerForm.lastName) newErrors.lastName = "Last name is required.";
    if (!registerForm.CIN) newErrors.CIN = "CIN is required.";
    if (!registerForm.email) newErrors.email = "Email is required.";
    else if (!validateEmail(registerForm.email))
      newErrors.email = "Invalid email format.";
    if (!registerForm.role) newErrors.role = "Role is required.";

    if (registerForm.role === "Student" && !registerForm.institutionName)
      newErrors.institutionName = "Institution name is required.";
    if (registerForm.role === "Teacher" && !registerForm.speciality)
      newErrors.speciality = "Speciality is required.";

    setErrors(newErrors);

    // Stop submission if there are validation errors
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      firstName: registerForm.firstName,
      lastName: registerForm.lastName,
      CIN: registerForm.CIN,
      email: registerForm.email,
      role: registerForm.role,
      ...(registerForm.role === "Student" && {
        institutionName: registerForm.institutionName,  
      }),
      ...(registerForm.role === "Teacher" && { speciality: registerForm.speciality }),
    };

    console.log("Sending payload to backend:", payload); // Debugging

    try {
      const response = await axios.post("http://localhost:3000/api/signup", payload);

      if (response.status === 201) {
        setSuccess(true);
        console.log("Account created successfully:", response.data); // Debugging
        setTimeout(() => navigate("/dashboard"), 3000);
      } else {
        console.error("Unexpected response:", response);
        setServerError("An unexpected error occurred. Please try again.");
      }
    } catch (err) {
      console.error("Error during registration:", err.response || err.message);
      if (err.response && err.response.data) {
        setServerError(err.response.data.message || "Error occurred during registration.");
      } else {
        setServerError("Server connection error. Please try again.");
      }
    }
  };

  const handlePopupClose = () => {
    setSuccess(false);
  };

  return (
    <div className="register-backgroundR">
      <div className="form-containerR">
        <form onSubmit={handleSubmit}>
          <h2 className="register-title">Register</h2>

          {/* Role Selection */}
          <div className="form-groupR">
            <button
              type="button"
              className={`user-type-btn1 ${
                registerForm.role === "Student" ? "selected" : ""
              }`}
              onClick={() => setRegisterForm({ ...registerForm, role: "Student" })}
            >
              Student
            </button>
            <button
              type="button"
              className={`user-type-btn1 ${
                registerForm.role === "Teacher" ? "selected" : ""
              }`}
              onClick={() => setRegisterForm({ ...registerForm, role: "Teacher" })}
            >
              Teacher
            </button>
            {errors.role && <div className="error-messageR">{errors.role}</div>}
          </div>

          {/* First Name */}
          <div className="form-groupR">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              className={`form-inputR ${errors.firstName ? "is-invalid" : ""}`}
              value={registerForm.firstName}
              onChange={handleInputChange}
            />
            {errors.firstName && <div className="error-messageR">{errors.firstName}</div>}
          </div>

          {/* Last Name */}
          <div className="form-groupR">
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              className={`form-inputR ${errors.lastName ? "is-invalid" : ""}`}
              value={registerForm.lastName}
              onChange={handleInputChange}
            />
            {errors.lastName && <div className="error-messageR">{errors.lastName}</div>}
          </div>

          {/* CIN */}
          <div className="form-groupR">
            <input
              type="text"
              name="CIN"
              placeholder="CIN"
              className={`form-inputR ${errors.CIN ? "is-invalid" : ""}`}
              value={registerForm.CIN}
              onChange={handleInputChange}
            />
            {errors.CIN && <div className="error-messageR">{errors.CIN}</div>}
          </div>

          {/* Email */}
          <div className="form-groupR">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className={`form-inputR ${errors.email ? "is-invalid" : ""}`}
              value={registerForm.email}
              onChange={handleInputChange}
            />
            {errors.email && <div className="error-messageR">{errors.email}</div>}
          </div>

          {/* Institution Name for Students */}
          {registerForm.role === "Student" && (
            <div className="form-groupR">
              <input
                type="text"
                name="institutionName"
                placeholder="Institution Name"
                className={`form-inputR ${
                  errors.institutionName ? "is-invalid" : ""
                }`}
                value={registerForm.institutionName}
                onChange={handleInputChange}
              />
              {errors.institutionName && (
                <div className="error-messageR">{errors.institutionName}</div>
              )}
            </div>
          )}

          {/* Speciality for Teachers */}
          {registerForm.role === "Teacher" && (
            <div className="form-groupR">
              <input
                type="text"
                name="speciality"
                placeholder="Speciality"
                className={`form-inputR ${
                  errors.speciality ? "is-invalid" : ""
                }`}
                value={registerForm.speciality}
                onChange={handleInputChange}
              />
              {errors.speciality && (
                <div className="error-messageR">{errors.speciality}</div>
              )}
            </div>
          )}

          {serverError && (
            <div className="error-messageR server-error">{serverError}</div>
          )}

          <button type="submit" className="register-btnR">
            Register
          </button>
        </form>
      </div>

      {/* Success Snackbar */}
      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={handlePopupClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handlePopupClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          Account created successfully!
        </Alert>
      </Snackbar>
    </div>
  );
};


export default Register;
