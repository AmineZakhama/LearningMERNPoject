import React, { useEffect, useState } from 'react';
import '../Css/LoginRegister.css';
import axios from 'axios';

function LoginRegister() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/auth/register', formData);
      console.log('Registration successful:', response.data);
    } catch (error) {
      console.error('There was an error during registration!', error.response ? error.response.data : error.message);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', loginData);
      console.log('Login successful:', response.data);
    } catch (error) {
      console.error('There was an error during login!', error);
    }
  };

  useEffect(() => {
    const content = document.getElementById('content');
    const registerBtn = document.getElementById('register');
    const loginBtn = document.getElementById('login');
    const body = document.querySelector('body');

    if (registerBtn && loginBtn) {
      registerBtn.addEventListener('click', () => {
        content.classList.add('active');
        body.classList.add('register-active');
      });

      loginBtn.addEventListener('click', () => {
        content.classList.remove('active');
        body.classList.remove('register-active');
      });
    }
  }, []);

  return (
    <div className='background-gradient'>
      <div className='content justify-content-center align-items-center d-flex shadow-lg' id='content'>

        {/* Register form */}
        <div className='col-md-6 d-flex justify-content-center'>
          <form onSubmit={handleRegisterSubmit}>
            <div className='header-text mb-4'>
              <h1>Create Account</h1>
            </div>
            <div className='input-group mb-3'>
              <input
                type='text'
                name='firstName'
                value={formData.firstName}
                onChange={handleChange}
                placeholder='First Name'
                className='form-control form-control-lg bg-light fs-6'
              />
            </div>
            <div className='input-group mb-3'>
              <input
                type='text'
                name='lastName'
                value={formData.lastName}
                onChange={handleChange}
                placeholder='Last Name'
                className='form-control form-control-lg bg-light fs-6'
              />
            </div>
            <div className='input-group mb-3'>
              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='Email'
                className='form-control form-control-lg bg-light fs-6'
              />
            </div>
            <div className='input-group mb-3'>
              <input
                type='password'
                name='password'
                value={formData.password}
                onChange={handleChange}
                placeholder='Password'
                className='form-control form-control-lg bg-light fs-6'
              />
            </div>
            <div className='input-group mb-3 justify-content-center'>
              <button type='submit' className='btn border-white text-white w-50 fs-6'>Register</button>
            </div>
          </form>
        </div>

        {/* Login form */}
        <div className='col-md-6 right-box'>
          <form onSubmit={handleLoginSubmit}>
            <div className='header-text mb-4'>
              <h1>Sign In</h1>
            </div>
            <div className='input-group mb-3'>
              <input
                type='email'
                name='email'
                value={loginData.email}
                onChange={handleLoginChange}
                placeholder='Email'
                className='form-control form-control-lg bg-light fs-6'
              />
            </div>
            <div className='input-group mb-3'>
              <input
                type='password'
                name='password'
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder='Password'
                className='form-control form-control-lg bg-light fs-6'
              />
            </div>
            <div className='input-group mb-5 d-flex justify-content-between'>
              <div className='form-check'>
                <input type='checkbox' className='form-check-input' id='formcheck' />
                <label htmlFor='formcheck' className='form-check-label text-secondary'>
                  <small>Remember me</small>
                </label>
              </div>
              <div className='forgot'>
                <small>
                  <a href='#'>Forgot password?</a>
                </small>
              </div>
            </div>
            <div className='input-group mb-3 justify-content-center'>
              <button type='submit' className='btn text-white w-50 fs-6'>Login</button>
            </div>
          </form>
        </div>

        {/* Switch panel */}
        <div className='switch-content'>
          <div className='switch'>
            <div className='switch-panel switch-left'>
              <h1>Hello, Again</h1>
              <p>We are happy to see you back</p>
              <button className='hidden btn border-white text-white w-50 fs-6' id='login'>Login</button>
            </div>
            <div className='switch-panel switch-right'>
              <h1>Welcome</h1>
              <p>Join Our Unique Platform, Explore a New Experience</p>
              <button className='hidden btn border-white text-white w-50 fs-6' id='register'>Register</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginRegister;