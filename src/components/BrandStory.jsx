import './BrandStory.css';

const STANDARDS = [
  {
    value: '1,900–2,200m',
    label: 'High-elevation micro-lots',
  },
  {
    value: 'Direct Trade',
    label: 'Long-term farm partnerships',
  },
  {
    value: 'Small Batch',
    label: 'Roasted Tue & Fri in Portland',
  },
];

export default function BrandStory() {
  return (
    <section id="story" className="brand-story">
      <div className="container story-grid">
        <div className="story-media">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85"
            alt="Freshly roasted specialty coffee beans cooling in a small-batch roaster"
            className="story-image"
            loading="lazy"
          />
        </div>

        <div className="story-content">
          <p className="story-eyebrow">Our Philosophy</p>
          <h2 className="story-title">
            Quiet craftsmanship, from origin to cup.
          </h2>
          <p className="story-text">
            We believe great coffee shouldn&rsquo;t be rushed or masked behind a
            dark roast. Every lot at Kora Roasters is selected during harvest
            season directly from smallholder producers and roasted lightly to
            preserve clarity, sweetness, and natural terroir.
          </p>
          <p className="story-text">
            Each bag is packed to order within 24 hours of roasting, stamped
            with its roast date, and ground to match your exact brewing ritual—
            whether that&rsquo;s a morning pour-over or a double shot of
            espresso.
          </p>

          <div className="story-standards">
            {STANDARDS.map((item) => (
              <div key={item.label} className="story-standard-item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}