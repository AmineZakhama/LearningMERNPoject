import React, { useState } from "react";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [, setCookie] = useCookies(['token']);
  const navigate = useNavigate();

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginForm({ ...loginForm, [name]: value });
    setErrors({ ...errors, [name]: '' });
    setServerError('');
  };

  // Email validation function
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Frontend validation
    if (!loginForm.email) {
      newErrors.email = 'Email is required.';
    } else if (!validateEmail(loginForm.email)) {
      newErrors.email = 'Invalid email format.';
    }

    if (!loginForm.password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);

    // If no validation errors, proceed to API call
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const response = await axios.post('http://localhost:3000/api/signin', {
          email: loginForm.email,
          password: loginForm.password,
        });

        // Successful login
        if (response.status === 200) {
          const { token } = response.data;

          // Set the token in cookies with a 1-hour expiration
          setCookie('token', token, { path: '/', maxAge: 3600 });

          // Redirect to the dashboard
          navigate('/dashboard');
        }
      } catch (err) {
        const message = err.response ? err.response.data.msg : 'Failed to connect to the server. Please try again later.';
        setServerError(message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="login-background">
      <div className="login-form-wrapper">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="login-form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className={`login-form-input ${errors.email ? 'is-invalid' : ''}`}
              value={loginForm.email}
              onChange={handleInputChange}
              onKeyPress={event => event.key === 'Enter' && handleSubmit(event)}
            />
            {errors.email && <div className="login-error">{errors.email}</div>}
          </div>

          <div className="login-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className={`login-form-input ${errors.password ? 'is-invalid' : ''}`}
              value={loginForm.password}
              onChange={handleInputChange}
              onKeyPress={event => event.key === 'Enter' && handleSubmit(event)}
            />
            {errors.password && <div className="login-error">{errors.password}</div>}
          </div>

          {serverError && <div className="login-error server-error">{serverError}</div>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging In...' : 'Log In'}
          </button>
        </form>

        <p>
          Don't have an account? 
          <button className="login-text-link" onClick={() => navigate("/register")} style={{ background: 'none', border: 'none', color: '#069', cursor: 'pointer' }}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
