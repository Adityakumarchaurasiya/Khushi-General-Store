import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { products, categories } from '../data/products';
import { store } from '../config/store';

const about = {
  'Staples & oils': 'Rice, atta, salt and cooking oils for every kitchen',
  'Spices & masala': 'Turmeric, chilli, garam masala and whole spices',
  Vegetables: 'Daily fresh onions, potatoes and tomatoes',
  'Dairy & bakery': 'Milk, fresh curd, cheese and bread',
  'Biscuits & snacks': 'All varieties of biscuits, namkeen and tea',
  'Daily needs': 'Soap, shampoo, toothbrush and cleaning essentials',
};

const highlights = [
  ['Fresh Daily Stock', 'Restocked every morning for home kitchens'],
  ['Retail & Wholesale', 'Single packets to 50 kg sacks and tins'],
  ['Honest Local Rates', 'Transparent counter and bulk pricing'],
  ['Quick Order Support', 'Call or WhatsApp your list anytime'],
];

const steps = [
  ['Send your list', 'Call or WhatsApp us the items and quantities you need.'],
  ['Get your price', 'We confirm today’s rate and what is ready in stock.'],
  ['Collect your order', 'Pick it up at the counter, or ask us about delivery.'],
];

export default function Home() {
  const [noPhoto, setNoPhoto] = useState(false);

  return (
    <>
      <Seo
        title={`${store.name} | Kirana Dukan & Wholesale Store in Delar Chock, Chainpur — ${store.owner}`}
        description={`${store.name} (Khush General Store) — your trusted kirana dukan & general store near you at ${store.address}, run by ${store.owner}. Retail & wholesale rice, atta, spices, cooking oils, dairy, vegetables & daily needs.`}
        keywords="general store near me, khushi general store, khush general store, kirana dukan, delar chock chainpur store, sandeep chaurasiya shop, sandeep chaurasiya dukan, wholesale kirana store chainpur"
      />
      {/* Hero Section */}
      <section className="wrap hero">
        <div className="shop">
          <div className="sign">{store.name}</div>
          <div className="awning" />
          {noPhoto ? (
            <div className="photo empty">
              <b>Your shop photo goes here</b>
              <span>Save it as public/images/shop.jpg</span>
            </div>
          ) : (
            <img
              className="photo"
              src="public\images\Stylized General Store Shopkeeper Scene.png"
              alt={`Front of ${store.name} — ${store.owner} Kirana Dukan at ${store.address}`}
              onError={() => setNoPhoto(true)}
            />
          )}
        </div>

        <div className="hero-copy">
          <span className="hero-badge anim-rise">
            {store.name} • {store.address} • Retail &amp; Wholesale
          </span>
          <h1 className="anim-rise anim-delay-1">
            Your trusted kirana dukan at Delar Chock,{' '}
            <span className="text-shimmer">by the packet or by the sack.</span>
          </h1>
          <p className="lead anim-rise anim-delay-2">
            Welcome to {store.name} (Khush General Store), run by {store.owner} at{' '}
            {store.address}. Spices, cooking oils, milk, curd, cheese, all varieties of
            biscuits, onions, potatoes, snacks and daily needs — available in retail and wholesale.
          </p>
          <div className="actions anim-rise anim-delay-3">
            <Link className="btn" to="/products">
              Browse products
            </Link>
            <Link className="btn alt" to="/products?mode=wholesale">
              See wholesale rates
            </Link>
          </div>
          <p className="hours-pill anim-rise anim-delay-3">
            <strong>Open:</strong> {store.hours}
          </p>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="wrap section-tight">
        <div className="highlights-grid">
          {highlights.map(([title, desc], idx) => (
            <div
              key={title}
              className="highlight-card anim-rise"
              style={{ animationDelay: `${0.1 + idx * 0.08}s` }}
            >
              <span className="highlight-dot" aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Browse Aisles</span>
            <h2>Shop by category</h2>
          </div>
          <Link className="section-link" to="/products">
            View all products →
          </Link>
        </div>
        <div className="grid">
          {categories.map((c) => {
            const sample = products.find((p) => p.category === c);
            return (
              <Link
                key={c}
                className="card category-card"
                to={`/products?cat=${encodeURIComponent(c)}`}
              >
                <div className="card-media real-photo">
                  <img
                    src={sample.img}
                    alt={c}
                    onError={(e) => {
                      e.currentTarget.src = sample.fallbackImg;
                    }}
                  />
                </div>
                <h3>{c}</h3>
                <p>{about[c]}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bulk Ordering Section */}
      <section className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Wholesale &amp; Functions</span>
            <h2>Ordering in bulk is simple</h2>
          </div>
        </div>
        <ol className="grid wide">
          {steps.map(([t, d], i) => (
            <li className="card step-card" key={t}>
              <span className="num">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Local Store & Reach Us Section */}
      <section className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Delar Chock, Chainpur • {store.owner}</span>
            <h2>Visit or Reach {store.name}</h2>
          </div>
          <Link className="section-link" to="/contact">
            Send order list →
          </Link>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <p className="lead" style={{ marginBottom: '16px' }}>
            Looking for a reliable <strong>general store near me</strong> or{' '}
            <strong>kirana dukan</strong> in <strong>Delar Chock, Chainpur</strong>? Visit{' '}
            <strong>{store.owner}&apos;s shop</strong> ({store.name} / Khush General Store) for
            daily household groceries, fresh vegetables, dairy, and wholesale ration supplies at
            honest local rates.
          </p>
          <div className="actions" style={{ marginBottom: 0 }}>
            <a className="btn" href={`tel:${store.phone.replace(/\s/g, '')}`}>
              Call {store.phone}
            </a>
            <a
              className="btn alt"
              href={`https://wa.me/${store.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Order
            </a>
            <a
              className="btn alt"
              href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              Directions to {store.address}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
