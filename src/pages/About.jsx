import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { store } from '../config/store';

const who = [
  ['cooked_rice', 'For your home', 'Single packets or the full monthly ration in one visit.'],
  ['bread', 'For your business', 'Sacks, crates and cartons at wholesale rates.'],
  ['cookie', 'For functions', 'Bulk supply planned around your guest count.'],
];

export default function About() {
  const [noOwnerPhoto, setNoOwnerPhoto] = useState(false);

  return (
    <section className="wrap">
      <Seo
        title={`About ${store.name} | ${store.owner} Dukan — Delar Chock, Chainpur`}
        description={`Learn about ${store.name} (Khush General Store), run by ${store.owner} at ${store.address}. Trusted neighbourhood kirana dukan and bulk wholesale supplier.`}
        keywords="sandeep chaurasiya shop, sandeep chaurasiya dukan, khushi general store about, delar chock chainpur store, kirana dukan chainpur"
      />
      <div className="about-hero">
        <div className="about-copy">
          <span className="eyebrow">Our Story &amp; Craft • {store.address}</span>
          <h1>About {store.name}</h1>
          <p className="lead">
            Run personally by <strong>{store.owner}</strong> at <strong>{store.address}</strong>,{' '}
            {store.name} (also known locally as Khush General Store &amp; {store.owner} Kirana
            Dukan) is built on honest weights, fresh daily stock, and fair pricing for both
            neighbourhood homes and bulk wholesale buyers.
          </p>

          <div className="owner-badge-card">
            <div>
              <small>Proprietor</small>
              <strong>{store.owner}</strong>
            </div>
            <div className="owner-quick-links">
              <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
              <a href={`mailto:${store.email}`}>{store.email}</a>
            </div>
          </div>

          <div className="actions">
            <Link className="btn" to="/products">
              Explore products
            </Link>
            <Link className="btn alt" to="/contact">
              Get in touch
            </Link>
          </div>
        </div>

        {/* Human-Craft Owner Collage */}
        <div className="craft-collage" aria-label="Owner and store collage">
          <div className="collage-main">
            <span className="craft-tape" aria-hidden="true" />
            {noOwnerPhoto ? (
              <div className="owner-placeholder">
                <span className="owner-monogram">SC</span>
                <b>{store.owner}</b>
                <span>Save owner photo as public/images/owner.jpg</span>
              </div>
            ) : (
              <img
                src="public\images\WhatsApp Image 2026-12-23 at 11.58.19 AM.jpeg"
                alt={`${store.owner} — Owner of ${store.name}`}
                onError={() => setNoOwnerPhoto(true)}
              />
            )}
            <div className="collage-caption">
              <strong>{store.owner}</strong>
              <span>Owner • {store.name}</span>
            </div>
          </div>

          <div className="collage-tile tile-top">
            <img src="./images/cooked_rice.png" alt="Daily staples" />
            <span>Daily Staples</span>
          </div>

          <div className="collage-tile tile-mid">
            <img src="./images/red_apple.png" alt="Fresh produce" />
            <span>Fresh Produce</span>
          </div>

          <div className="collage-tile tile-bot">
            <img src="./images/bread.png" alt="Wholesale supply" />
            <span>Bulk Wholesale</span>
          </div>

          <div className="collage-stamp" aria-hidden="true">
            RETAIL
            <br />• &amp; •
            <br />
            BULK
          </div>
        </div>
      </div>

      <div className="section-head" style={{ marginTop: '36px' }}>
        <div>
          <span className="eyebrow">Who We Serve</span>
          <h2>Built for every kitchen &amp; counter</h2>
        </div>
      </div>

      <div className="grid wide">
        {who.map(([img, title, text]) => (
          <div className="card craft-card" key={title}>
            <div className="card-media">
              <img src={`./images/${img}.png`} alt="" />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
