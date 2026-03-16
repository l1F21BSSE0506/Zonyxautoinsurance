import React from 'react';
import './Logo.css';

const Logo = ({ className = '', size = 48, showText = true }) => {
  return (
    <div className={`zonyx-logo-container ${className}`}>
      <div className="logo-icon-wrapper" style={{ width: size, height: (size * 1.2) }}>
        <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
          {/* Shield Base */}
          <path
            className="shield-base"
            d="M50 5L90 25V60C90 85 70 105 50 115C30 105 10 85 10 60V25L50 5Z"
            fill="url(#shield_grad)"
          />

          {/* Shield Border with Gold Gradient */}
          <path
            className="shield-border"
            d="M50 5L90 25V60C90 85 70 105 50 115C30 105 10 85 10 60V25L50 5Z"
            stroke="url(#gold_grad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Shield Highlights/Facets */}
          <path d="M50 5L90 25V60C90 85 70 105 50 115V5Z" fill="white" fillOpacity="0.03" />
          <path d="M50 5L10 25V60C10 85 30 105 50 115V5Z" fill="black" fillOpacity="0.1" />

          {/* Golden Stylized Z */}
          <path
            className="letter-z"
            d="M32 42V38H68V42L40 78H68V82H32V78L60 42H32Z"
            fill="url(#gold_grad)"
            filter="url(#glow)"
          />

          <defs>
            <linearGradient id="shield_grad" x1="50" y1="5" x2="50" y2="115" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1a1a1a" />
              <stop offset="1" stopColor="#000000" />
            </linearGradient>

            <linearGradient id="gold_grad" x1="10" y1="5" x2="90" y2="115" gradientUnits="userSpaceOnUse">
              <stop stopColor="#BF953F" />
              <stop offset="0.25" stopColor="#FCF6BA" />
              <stop offset="0.5" stopColor="#B38728" />
              <stop offset="0.75" stopColor="#FBF5B7" />
              <stop offset="1" stopColor="#AA771C" />
            </linearGradient>

            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
        </svg>
      </div>
      {showText && (
        <div className="logo-text-wrapper">
          <span className="logo-brand">ZONYX</span>
          <div className="logo-tagline-container">
            <div className="tagline-line"></div>
            <span className="logo-tagline">AUTO INSURANCE</span>
            <div className="tagline-line"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Logo;
