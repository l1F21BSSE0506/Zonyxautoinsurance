import './About.css';

const AgentIcon = () => (
  <svg className="step-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="16" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M32 28C22.06 28 14 32.49 14 38V48c0 2.21 1.79 4 4 4h36c2.21 0 4-1.79 4-4V38C50 32.49 41.94 28 32 28Z" 
          stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DocumentIcon = () => (
  <svg className="step-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="8" width="36" height="48" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <line x1="20" y1="16" x2="44" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="20" y1="26" x2="44" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="20" y1="36" x2="44" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="20" y1="46" x2="30" y2="46" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const HandshakeIcon = () => (
  <svg className="step-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 34c-2 0-4 2-4 4v8c0 2 2 4 4 4h12l8-8-8-8H12Z" 
          stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M52 34c2 0 4 2 4 4v8c0 2-2 4-4 4H40l-8-8 8-8h12Z" 
          stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M24 26c0-4 4-8 8-8s8 4 8 8v8" 
          stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const About = () => {
  return (
    <div className="page-container fade-in visible">
      <div className="page-header">
        <h1>About <span className="gold-text">Zonyx</span></h1>
        <p>Premium auto insurance backed by decades of trust and cutting-edge technology.</p>
      </div>
      
      <div className="page-content">
        {/* Mission & Values Section */}
        <div className="about-hero">
          <div className="hero-left">
            <h2>Our Mission</h2>
            <p>At Zonyx Auto Insurance, we believe that every vehicle and every driver deserves uncompromising protection. We blend cutting-edge technology with industry-leading coverage to deliver peace of mind on every journey.</p>
            <div className="mission-highlights">
              <div className="highlight-item">
                <div className="highlight-number">25+</div>
                <div className="highlight-text">Years of Excellence</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">5M+</div>
                <div className="highlight-text">Trusted Drivers</div>
              </div>
              <div className="highlight-item">
                <div className="highlight-number">24/7</div>
                <div className="highlight-text">Expert Support</div>
              </div>
            </div>
          </div>
          <div className="hero-divider"></div>
          <div className="hero-right">
            <h2>Why Choose Us?</h2>
            <div className="benefits-list">
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>Premium Protection</h4>
                  <p>Coverage tailored to your exact lifestyle and needs</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>24/7 Support</h4>
                  <p>Dedicated agents ready to assist you anytime</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">✓</div>
                <div>
                  <h4>Smart Claims</h4>
                  <p>Lightning-fast resolutions with advanced technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Work Process Section */}
        <div className="work-process-section">
          <div className="process-header">
            <h2>Our Work Process</h2>
            <p className="process-subtitle">Three Simple Steps to Your Complete Coverage</p>
          </div>
          
          <div className="work-process-steps">
            <div className="work-step">
              <div className="step-icon-wrapper">
                <AgentIcon />
              </div>
              <div className="step-number">01</div>
              <h3>Connect with an Agent</h3>
              <p>Get personalized guidance from our expert insurance specialists who understand your unique needs</p>
            </div>

            <div className="step-connector"></div>

            <div className="work-step">
              <div className="step-icon-wrapper">
                <DocumentIcon />
              </div>
              <div className="step-number">02</div>
              <h3>Select Best Policy</h3>
              <p>Choose from our comprehensive range of coverage options designed for every driver</p>
            </div>

            <div className="step-connector"></div>

            <div className="work-step">
              <div className="step-icon-wrapper">
                <HandshakeIcon />
              </div>
              <div className="step-number">03</div>
              <h3>Review and Purchase</h3>
              <p>Complete your coverage with confidence and instant peace of mind</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
