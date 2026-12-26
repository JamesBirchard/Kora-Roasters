import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import './AnnouncementBar.css';

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" role="region" aria-label="Store announcements">
      <p className="announcement-text">
        Complimentary shipping on orders over ${FREE_SHIPPING_THRESHOLD} · Roasted
        fresh every Tuesday &amp; Friday
      </p>
    </div>
  );
}