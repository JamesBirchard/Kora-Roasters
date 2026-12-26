import { useState } from 'react';
import './Newsletter.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.');
      setSubscribed(false);
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section id="newsletter" className="newsletter">
      <div className="container newsletter-inner">
        <p className="newsletter-eyebrow">Roast Dispatch</p>
        <h2 className="newsletter-title">
          First access to seasonal micro-lots.
        </h2>
        <p className="newsletter-subtitle">
          Join our list for monthly brew guides, new harvest releases, and 10%
          off your first order.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            className="newsletter-input"
            placeholder="you@example.com"
            aria-label="Email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
          />
          <button type="submit" className="btn newsletter-btn">
            Subscribe
          </button>
        </form>

        {error && (
          <p className="newsletter-feedback error" role="alert">
            {error}
          </p>
        )}

        {subscribed && (
          <p className="newsletter-feedback success" role="status">
            You&rsquo;re on the list. Welcome to Kora Roasters.
          </p>
        )}
      </div>
    </section>
  );
}