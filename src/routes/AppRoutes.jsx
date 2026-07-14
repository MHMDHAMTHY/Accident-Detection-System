import React from 'react';
import { Routes, Route } from 'react-router-dom';

/* Page & Component Imports */
import LoadingScreen from '../components/loading/LoadingScreen';
import Login from '../pages/Login';

/**
 * AppRoutes Component
 * Defines the application routing structure.
 *
 * Routes:
 *   /       → Loading / Splash Screen
 *   /login  → Login Page (placeholder)
 */
const AppRoutes = () => {
  return (
    <Routes>
      {/* Loading Screen — Entry Point */}
      <Route path="/" element={<LoadingScreen />} />

      {/* Login Page — Redirected after loading completes */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;
