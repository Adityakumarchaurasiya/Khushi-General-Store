import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { store } from '../config/store';

export default function Header() {
  const go = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const search = (e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    go(`/products?q=${encodeURIComponent(q)}`);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="wrap bar glass">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark" aria-hidden="true">K</span>
          <span className="logo-text">
            <strong>{store.name}</strong>
            <small>Retail &amp; Wholesale</small>
          </span>
        </Link>

        <form className="search" onSubmit={search}>
          <input
            name="q"
            type="search"
            placeholder="Search rice, atta, milk, soap..."
            aria-label="Search products"
          />
          <button className="btn small" type="submit">
            Search
          </button>
        </form>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'open' : ''}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
