import './GetInTouch.css';
import { Phone } from 'lucide-react';

const GetInTouch = () => {
  return (
    <section className="get-in-touch-section">
      <div className="get-in-touch-container">
        <button className="get-in-touch-btn">GET IN TOUCH</button>
        <div className="phone-icon-wrapper">
          <Phone size={45} strokeWidth={1.5} color="#ffffff" />
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
