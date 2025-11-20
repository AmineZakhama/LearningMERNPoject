import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Courses from './components/Courses';
import LoginRegister from './components/LoginRegister';
import Contact from './components/Contact';

// Dashboard pages
import Dashboard from './components/dash/Dashbord';
import Header from './components/dash/D_Header';
import D_Sidebar from './components/dash/D_Sidebar';

import './App.css';

const AppContent = () => {
  const location = useLocation(); // Get the current location

  // List of routes where Navbar should not be shown
  const hideNavbarRoutes = [
    '/dashboard',
    '/ManagerInterface',
  ];

  // Check if the current location is in the list of routes where Navbar should be hidden
  const shouldHideNavbar = hideNavbarRoutes.some(route => location.pathname.startsWith(route));

  return (
    <>
      {/* Render Navbar only if the current route is not in the hideNavbarRoutes list */}
      {!shouldHideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/LoginRegister" element={<LoginRegister />} />
        <Route path="/contact" element={<Contact />} />

        {/* Dashboard routes */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;