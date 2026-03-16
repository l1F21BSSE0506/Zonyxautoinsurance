import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <div className="testimonials-label">CLIENT'S TESTIMONIAL</div>
          <h2 className="testimonials-headline">What Our Clients Say About Our Company</h2>
          <div className="testimonials-divider"></div>
        </div>

        <div className="testimonials-content">
          <div className="testimonial-card">
            <div className="testimonial-stars">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>

            <p className="testimonial-text">
              After enquiring about my first insurance product with the team I have gone on to move more products over. From start to finish, every time, the team is professional and knowledgeable. Thank you team for making something so complicated, so simple!
            </p>

            <div className="testimonial-author">
              <div className="author-info">
                <h4 className="author-name">Mohammed</h4>
                <p className="author-company">Prestige Vehicle Rentals</p>
              </div>
              <div className="testimonial-quote">❝</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
