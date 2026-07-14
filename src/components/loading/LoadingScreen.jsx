import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/* Component Imports */
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import FeatureCards from './FeatureCards';
import ProgressBar from './ProgressBar';
import AuthorizedAccessCard from './AuthorizedAccessCard';

/* Asset Imports */
import logoImg from '../../assets/images/logo.png';
import backgroundImg from '../../assets/images/background.jpg';

/* Style Import */
import '../../styles/LoadingScreen.css';

/**
 * Non-linear progress steps to simulate realistic loading.
 * Each value represents a target percentage.
 */
const PROGRESS_STEPS = [
  0, 2, 5, 9, 13, 18, 24, 31, 39, 47, 56, 64, 72, 81, 89, 95, 98, 100
];

/** Time interval between steps (ms) — ~300ms × 17 steps ≈ 5.1 seconds */
const STEP_INTERVAL = 300;

/** Delay after reaching 100% before starting fade-out (ms) */
const REDIRECT_DELAY = 500;

/** Fade out animation duration (ms) */
const FADE_OUT_DURATION = 300;

/**
 * Returns a dynamic status message based on the progress percentage.
 */
const getStatusMessage = (progress) => {
  if (progress < 10) return "Initializing AI Engine...";
  if (progress < 25) return "Loading Secure Modules...";
  if (progress < 45) return "Connecting Smart Services...";
  if (progress < 65) return "Preparing Dashboard...";
  if (progress < 85) return "Verifying Assets...";
  if (progress < 100) return "Almost Ready...";
  return "Loading Complete...";
};

/**
 * LoadingScreen Component
 * Main splash/loading screen for SLTB SafeTrack AI.
 * Displays hero, features, progress bar, and authorized access info.
 * Automatically navigates to /login after loading completes.
 */
const LoadingScreen = () => {
  const navigate = useNavigate();

  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const progress = PROGRESS_STEPS[stepIndex];
  const statusMessage = getStatusMessage(progress);

  /**
   * Progress Timer
   * Advances through non-linear progress steps at fixed intervals.
   */
  useEffect(() => {
    if (stepIndex >= PROGRESS_STEPS.length - 1) return;

    const timer = setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= PROGRESS_STEPS.length - 1) {
          clearInterval(timer);
          return PROGRESS_STEPS.length - 1;
        }
        return next;
      });
    }, STEP_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  /**
   * Completion & Navigation
   * When progress reaches 100%, mark complete → wait 500ms → fade out (300ms) → navigate.
   */
  useEffect(() => {
    if (progress === 100 && !isComplete) {
      setIsComplete(true);

      /* Start fade out after 500ms delay */
      const fadeTimer = setTimeout(() => {
        setIsFadingOut(true);
      }, REDIRECT_DELAY);

      /* Navigate to login page after fade out finishes (500ms + 300ms) */
      const navTimer = setTimeout(() => {
        navigate('/login');
      }, REDIRECT_DELAY + FADE_OUT_DURATION);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(navTimer);
      };
    }
  }, [progress, isComplete, navigate]);

  return (
    <div className={`loading-screen ${isFadingOut ? 'fade-out' : ''}`}>
      {/* ===== Header ===== */}
      <Header />

      {/* ===== Hero Section with Background ===== */}
      <main className="hero-section">
        {/* Background Image */}
        <div className="hero-background">
          <img
            src={backgroundImg}
            alt="SLTB Bus on Sri Lankan highway"
          />
          <div className="hero-overlay"></div>
        </div>

        {/* Hero Content */}
        <div className="hero-content">
          <div className="container">
            {/* ===== Hero Text ===== */}
            <div className="hero-text-area">
              <p className="hero-label">
                AI POWERED &bull; SAFE JOURNEYS &bull; SECURE SRI LANKA
              </p>
              <h2 className="hero-heading">
                Smart Monitoring for
                <span className="highlight">Safer Roads</span>
              </h2>
              <p className="hero-description">
                Advanced AI technology for real-time monitoring, safety alerts,
                and intelligent transportation management across Sri Lanka.
              </p>
            </div>

            {/* ===== Feature Cards ===== */}
            <FeatureCards />

            {/* ===== Loading Section ===== */}
            <section className="loading-section" aria-label="Loading Progress">
              {/* Logo */}
              <img
                src={logoImg}
                alt="SLTB SafeTrack AI Logo"
                className="loading-logo"
              />

              {/* Loading Text */}
              <p className="loading-text">
                Loading SLTB <span className="safe-track">SafeTrack</span>{' '}
                AI...
              </p>

              {/* Progress Bar */}
              <ProgressBar progress={progress} isComplete={isComplete} statusMessage={statusMessage} />
            </section>

            {/* ===== Authorized Access Card ===== */}
            <AuthorizedAccessCard />
          </div>
        </div>
      </main>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
};

export default LoadingScreen;
