import React from 'react';
import logoImg from '../../assets/images/logo.png';

/**
 * Header Component
 * Contains the top contact bar with phone, email, social icons,
 * and the brand bar with logo and system name.
 */
const Header = () => {
  return (
    <header>
      {/* ===== Top Contact Bar ===== */}
      <div className="top-contact-bar">
        <div className="container">
          <div className="row align-items-center">
            {/* Left: Contact Info */}
            <div className="col-md-6">
              <div className="contact-info">
                <a href="tel:0112345678">
                  <i className="bi bi-telephone-fill"></i> 0112 345 678
                </a>
                <a href="mailto:support@sltbsafetrack.lk">
                  <i className="bi bi-envelope-fill"></i> support@sltbsafetrack.lk
                </a>
              </div>
            </div>

            {/* Right: Social Links */}
            <div className="col-md-6">
              <div className="social-links justify-content-md-end justify-content-center">
                <span>Follow Us :</span>
                <a
                  href="#"
                  className="social-icon"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  href="#"
                  className="social-icon"
                  aria-label="Twitter"
                  title="Twitter"
                >
                  <i className="bi bi-twitter"></i>
                </a>
                <a
                  href="#"
                  className="social-icon"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <i className="bi bi-youtube"></i>
                </a>
                <a
                  href="#"
                  className="social-icon"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Brand Bar ===== */}
      <div className="brand-bar">
        <div className="container">
          <div className="brand-logo">
            <img
              src={logoImg}
              alt="SLTB SafeTrack AI Logo"
            />
            <div className="brand-text">
              <h1>SLTB SafeTrack AI</h1>
              <p>Sri Lanka Transport Board</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
