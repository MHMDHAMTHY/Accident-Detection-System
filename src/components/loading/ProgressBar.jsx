import React from 'react';

/**
 * ProgressBar Component
 * Animated progress bar with glow effect and percentage display.
 *
 * Props:
 * - progress (number): Current progress percentage (0–100)
 * - isComplete (boolean): Whether loading is complete
 */
const ProgressBar = ({ progress, isComplete, statusMessage }) => {
  return (
    <div className="progress-wrapper">
      {/* Progress Track */}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Loading progress"
      >
        {/* Progress Fill with gradient and glow */}
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Progress Text */}
      <p className={`progress-percentage ${isComplete ? 'loading-complete' : ''}`}>
        {isComplete ? (
          <>
            <i className="bi bi-check-circle-fill me-1"></i>
            {statusMessage}
          </>
        ) : (
          <>{statusMessage} &nbsp;&bull;&nbsp; {progress}%</>
        )}
      </p>
    </div>
  );
};

export default ProgressBar;
