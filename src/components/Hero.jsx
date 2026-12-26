import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">Small-Batch Specialty Roastery</p>
          <h1 className="hero-title">
            Single-origin precision, roasted to order.
          </h1>
          <p className="hero-subtitle">
            Ethically sourced micro-lots from East Africa and Latin America,
            roasted lightly to honor every farm’s natural terroir and delivered
            at peak freshness.
          </p>
          <div className="hero-actions">
            <a href="#shop" className="btn btn-primary">
              Shop Roasts
            </a>
            <a href="#story" className="btn btn-outline">
              Our Process
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <strong>24h</strong>
              <span>Roast-to-ship window</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Direct-trade lots</span>
            </div>
            <div>
              <strong>5</strong>
              <span>Precision grind profiles</span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"
            alt="Pour-over specialty coffee being prepared in a warm minimalist café"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}