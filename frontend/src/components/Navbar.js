import React from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import '../Css/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <nav className="navContainer">
        <div className="navWrapper">
          <div className="logoNavLinks">
            <div className="logo">EduMaster</div>
            <div className="navLinks">
              <NavLink to="/" className={({ isActive }) => (isActive ? 'activeNavLink' : 'navLink')}>
                Home
              </NavLink>
              <NavLink to="/courses" className={({ isActive }) => (isActive ? 'activeNavLink' : 'navLink')}>
                Courses
              </NavLink>
              <NavLink to="/careers" className={({ isActive }) => (isActive ? 'activeNavLink' : 'navLink')}>
                Careers
              </NavLink>
              <NavLink to="/blog" className={({ isActive }) => (isActive ? 'activeNavLink' : 'navLink')}>
                Blog
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => (isActive ? 'activeNavLink' : 'navLink')}>
                About Us
              </NavLink>
            </div>
          </div>
          <div className="authButtons">
            
            <button className="signupButton" onClick={() => navigate('/LoginRegister')}>
            Login
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
