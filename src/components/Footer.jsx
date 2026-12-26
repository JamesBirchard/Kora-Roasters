import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a href="#top" className="footer-brand">
            Kora <span>Roasters</span>
          </a>
          <p className="footer-tagline">
            Small-batch specialty coffee roasted with care and shipped fresh to
            your morning ritual.
          </p>
        </div>

        <div>
          <h3 className="footer-heading">Shop</h3>
          <ul className="footer-list">
            <li><a href="#shop">All Roasts</a></li>
            <li><a href="#collections">Single Origin</a></li>
            <li><a href="#collections">Espresso Blends</a></li>
            <li><a href="#collections">Decaf</a></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Roastery</h3>
          <ul className="footer-list">
            <li><a href="#story">Our Story</a></li>
            <li><a href="#reviews">Customer Reviews</a></li>
            <li><a href="#newsletter">Newsletter</a></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Visit &amp; Dispatch</h3>
          <p className="footer-text">
            418 Alder Street, Suite B<br />
            Portland, OR 97204
          </p>
          <p className="footer-text footer-hours">
            Roast Days: Tue &amp; Fri<br />
            hello@koraroasters.com
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {year} Kora Roasters. All rights reserved.</p>
        <p>Portfolio concept built with React &amp; Vite.</p>
      </div>
    </footer>
  );
}