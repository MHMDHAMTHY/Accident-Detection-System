import React from 'react';
import '../styles/LoadingScreen.css';

/**
 * Login Page — Placeholder
 * This page will be fully implemented later with authentication.
 * Currently displays a placeholder card confirming the redirect worked.
 */
const Login = () => {
  return (
    <div className="login-page">
      <div className="login-card">
        {/* Shield Icon */}
        <i className="bi bi-shield-lock-fill d-block"></i>

        {/* Title */}
        <h2>SLTB SafeTrack AI</h2>

        {/* Description */}
        <p>Login page will be implemented later.</p>
        <p className="mb-0" style={{ fontSize: '0.82rem' }}>
          Authentication system for SLTB employees and Police officers.
        </p>

        {/* Badge */}
        <div className="badge-info">
          <i className="bi bi-gear-fill me-1"></i>
          Under Development
        </div>
      </div>
    </div>
  );
};

export default Login;
