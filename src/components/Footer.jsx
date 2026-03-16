import { Link } from 'react-router-dom';
import Logo from './Logo';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="logo-link footer-logo">
            <Logo size={36} />
          </Link>
          <p className="footer-desc">
            Premium protection for the modern driver. Experience tailored coverage, confident rates, and dedicated support.
          </p>
        </div>

        <div className="footer-links">
          <div className="link-column">
            <h3>Company</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div className="link-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="link-column">
            <h3>Legal</h3>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service">Terms of Service</Link></li>
              <li><Link to="/cookie-policy">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Zonyx Auto Insurance. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
