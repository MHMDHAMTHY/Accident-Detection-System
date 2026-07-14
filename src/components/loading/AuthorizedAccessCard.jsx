import React from 'react';

/**
 * AuthorizedAccessCard Component
 * Glassmorphism card showing authorized access information
 * for SLTB employees and Police officers.
 */
const AuthorizedAccessCard = () => {
  return (
    <section className="authorized-section" aria-label="Authorized Access">
      <div className="authorized-card">
        {/* Left Side: Lock Icon + Text */}
        <div className="authorized-left">
          <i className="bi bi-lock-fill lock-icon"></i>
          <div className="authorized-text">
            <h5>This system is accessible only to authorized users.</h5>
            <p>
              SLTB employees and Police officers can login to access the
              system.
            </p>
          </div>
        </div>

        {/* Right Side: User Type Blocks */}
        <div className="authorized-right">
          {/* SLTB Block */}
          <div className="auth-user-block">
            <i className="bi bi-bus-front-fill auth-user-icon"></i>
            <div className="auth-user-info">
              <h6>SLTB</h6>
              <p>Authorized Users</p>
            </div>
          </div>

          {/* Police Officers Block */}
          <div className="auth-user-block">
            <i className="bi bi-shield-fill-check auth-user-icon"></i>
            <div className="auth-user-info">
              <h6>Police Officers</h6>
              <p>Authorized Users</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorizedAccessCard;
