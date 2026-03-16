import { Link } from 'react-router-dom';
import './IntroAbout.css';

const IntroAbout = () => {
  return (
    <section className="intro-about-section">
      <div className="intro-about-container">
        <div className="about-content">
          <div className="about-label">Introduction About Us</div>
          <h2 className="about-headline">
            At Zonyx, we deliver premium insurance solutions with zero hassle and complete peace of mind.
          </h2>
          <p className="about-description">
            Backed by decades of industry expertise, we combine cutting-edge technology with personalized service to protect what matters most to you.
          </p>

          <div className="about-policies">
            <p className="policies-text">Learn more about our commitment to you:</p>
            <div className="policies-links">
              <Link to="/privacy-policy" className="policy-link">Privacy Policy</Link>
              <span className="policy-divider">•</span>
              <Link to="/terms-of-service" className="policy-link">Terms of Service</Link>
              <span className="policy-divider">•</span>
              <Link to="/cookie-policy" className="policy-link">Cookie Policy</Link>
            </div>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-image-wrapper">
            <div className="premium-about-image">
              <div className="gradient-overlay"></div>
              <div className="image-content">
                <div className="image-accent accent-1"></div>
                <div className="image-accent accent-2"></div>
                <div className="image-accent accent-3"></div>
                
                <svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg" className="premium-office-svg">
                  <defs>
                    <linearGradient id="premiumGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#0066cc', stopOpacity: 0.1}} />
                      <stop offset="100%" style={{stopColor: '#0052a3', stopOpacity: 0.15}} />
                    </linearGradient>
                    <filter id="softGlow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Modern professional office scene */}
                  <rect width="600" height="500" fill="none"/>
                  
                  {/* Soft background elements */}
                  <circle cx="50" cy="80" r="120" fill="#0066cc" opacity="0.08" filter="url(#softGlow)"/>
                  <circle cx="550" cy="450" r="150" fill="#0066cc" opacity="0.06" filter="url(#softGlow)"/>
                  
                  {/* Professional desk setup */}
                  <rect x="40" y="320" width="520" height="140" rx="12" fill="#f5f5f5" stroke="#e0e0e0" strokeWidth="2"/>
                  <rect x="50" y="325" width="500" height="10" fill="#0066cc" opacity="0.15" rx="5"/>
                  
                  {/* Desk accessories - minimalist */}
                  <rect x="70" y="280" width="120" height="80" rx="8" fill="#fff" stroke="#ddd" strokeWidth="1.5"/>
                  <rect x="75" y="285" width="110" height="70" fill="#0066cc" opacity="0.08" rx="4"/>
                  
                  {/* Monitor with glow */}
                  <rect x="250" y="200" width="150" height="100" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="2"/>
                  <rect x="260" y="210" width="130" height="80" fill="#0066cc" opacity="0.25" rx="4"/>
                  <circle cx="325" cy="250" r="25" fill="#0066cc" opacity="0.15"/>
                  
                  {/* Monitor stand */}
                  <rect x="310" y="300" width="30" height="20" fill="#999" rx="3"/>
                  <circle cx="325" cy="325" r="12" fill="#666"/>
                  
                  {/* Modern lamp */}
                  <circle cx="440" cy="210" r="18" fill="#ffd700" filter="url(#softGlow)"/>
                  <rect x="435" y="228" width="10" height="50" fill="#888" rx="5"/>
                  <circle cx="440" cy="285" r="6" fill="#666"/>
                  <circle cx="440" cy="210" r="25" fill="#ffff99" opacity="0.1"/>
                  
                  {/* Plant decoration */}
                  <ellipse cx="120" cy="220" rx="35" ry="50" fill="#2d5016"/>
                  <circle cx="90" cy="180" r="18" fill="#3a6b1f"/>
                  <circle cx="120" cy="170" r="20" fill="#3a6b1f"/>
                  <circle cx="150" cy="190" r="18" fill="#3a6b1f"/>
                  <ellipse cx="120" cy="260" rx="40" ry="12" fill="#c26d5c"/>
                  
                  {/* Window with light */}
                  <rect x="420" y="80" width="140" height="120" rx="8" fill="#87ceeb" stroke="#999" strokeWidth="2"/>
                  <line x1="490" y1="80" x2="490" y2="200" stroke="#fff" strokeWidth="2"/>
                  <line x1="420" y1="140" x2="560" y2="140" stroke="#fff" strokeWidth="2"/>
                  
                  {/* Decorative elements */}
                  <rect x="70" y="140" width="80" height="60" rx="6" fill="#0066cc" opacity="0.08" stroke="#0066cc" strokeWidth="1" strokeDasharray="4,4"/>
                  <text x="110" y="175" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0066cc" opacity="0.6">Premium</text>
                </svg>
              </div>
            </div>
          </div>

          <div className="about-stats-box">
            <div className="stats-number">25+</div>
            <div className="stats-label">Years of Industry Excellence</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroAbout;
