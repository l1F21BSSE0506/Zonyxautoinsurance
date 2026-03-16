import './WorkProcess.css';

const AgentIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
    <circle cx="50" cy="25" r="15" stroke="#FFFFFF" fill="none"/>
    <path d="M 50 40 C 35 40 28 48 28 58 L 72 58 C 72 48 65 40 50 40" stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="42" y="62" width="16" height="18" rx="2" stroke="#FFFFFF" fill="none"/>
  </svg>
);

const DocumentIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M 30 15 L 30 85 C 30 90 34 95 40 95 L 75 95 C 80 95 85 90 85 85 L 85 35 L 55 15 Z" stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 55 15 L 55 35 L 85 35" stroke="#FFFFFF" fill="none" strokeLinecap="round"/>
    <circle cx="50" cy="55" r="7" fill="none" stroke="#FFFFFF"/>
    <path d="M 40 72 L 65 72" stroke="#FFFFFF" fill="none" strokeLinecap="round"/>
    <path d="M 40 80 L 65 80" stroke="#FFFFFF" fill="none" strokeLinecap="round"/>
  </svg>
);

const HandshakeIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M 20 45 L 20 30 C 20 20 26 15 35 15 C 42 15 48 20 50 28" stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 80 45 L 80 30 C 80 20 74 15 65 15 C 58 15 52 20 50 28" stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 20 45 C 20 50 25 55 35 60 L 65 60 C 75 55 80 50 80 45" stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 35 58 L 35 75 C 35 82 40 85 50 85 C 60 85 65 82 65 75 L 65 58" stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="35" cy="70" r="3" fill="#FFFFFF"/>
    <circle cx="65" cy="70" r="3" fill="#FFFFFF"/>
  </svg>
);

const WorkProcess = () => {
  const steps = [
    {
      number: '01',
      title: 'Connect with an Agent',
      description: 'Get in touch with our experienced insurance specialists who will guide you through the entire process.',
      icon: AgentIcon,
    },
    {
      number: '02',
      title: 'Select Best Policy',
      description: 'Browse and compare our comprehensive insurance packages tailored to your specific needs.',
      icon: DocumentIcon,
    },
    {
      number: '03',
      title: 'Review and Purchase',
      description: 'Review your chosen policy details and complete your purchase with confidence.',
      icon: HandshakeIcon,
    },
  ];

  return (
    <section className="work-process-section">
      <div className="work-process-container">
        <div className="process-label">WORK PROCESS</div>
        <h2 className="process-title">Your Insurance, Your Way: The Simple Steps to Coverage</h2>
        <div className="process-divider"></div>

        <div className="process-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="process-step">
                <div className="step-icon-box">
                  <Icon />
                </div>
                <div className="step-number-badge">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
