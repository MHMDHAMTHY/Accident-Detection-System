import React from 'react';

/**
 * FeatureCards Component
 * Displays four circular feature cards with Bootstrap Icons.
 */

/* Feature data array for reusability */
const features = [
  {
    icon: 'bi-bus-front-fill',
    title: 'Real-time Monitoring',
  },
  {
    icon: 'bi-exclamation-triangle-fill',
    title: 'Smart Alerts',
  },
  {
    icon: 'bi-bar-chart-line-fill',
    title: 'AI Powered Analytics',
  },
  {
    icon: 'bi-shield-fill-check',
    title: 'Secure & Reliable',
  },
];

const FeatureCards = () => {
  return (
    <section className="feature-cards-section" aria-label="Key Features">
      <div className="feature-cards-container">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            {/* Circular Icon */}
            <div className="feature-icon-circle">
              <i className={`bi ${feature.icon}`}></i>
            </div>
            {/* Feature Title */}
            <h6>{feature.title}</h6>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;
