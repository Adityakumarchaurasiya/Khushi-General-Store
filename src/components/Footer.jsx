import { Link } from 'react-router-dom';
import { store } from '../config/store';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap glass footer-shell">
        <div className="cols">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-mark" aria-hidden="true">K</span>
              <span className="logo-text">
                <strong>{store.name}</strong>
                <small>Prop. {store.owner}</small>
              </span>
            </div>
            <p className="footer-desc">
              Your trusted kirana dukan &amp; wholesale general store at {store.address} — fresh
              daily essentials by {store.owner}.
            </p>
          </div>

          <div className="links footer-explore">
            <h3>Explore</h3>
            <Link to="/products">Products</Link>
            <Link to="/products?mode=wholesale">Wholesale</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h3>Contact Details</h3>
            <div className="footer-contact">
              <a href={`tel:${store.phone.replace(/\s/g, '')}`}>📞 {store.phone}</a>
              <a href={`mailto:${store.email}`}>✉ {store.email}</a>
              <span>📍 {store.address}</span>
              <span>🕒 {store.hours}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {store.name}</small>
          <small>Created by Rantoai</small>
        </div>
      </div>
    </footer>
  );
}
