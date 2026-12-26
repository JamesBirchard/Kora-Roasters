import { TESTIMONIALS } from '../data/products';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section id="reviews" className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <p className="testimonials-eyebrow">Community Notes</p>
          <h2 className="testimonials-title">Brewed in daily rituals</h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <blockquote className="testimonial-quote">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="testimonial-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}