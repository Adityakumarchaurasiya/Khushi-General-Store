import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ p, bulk = false }) {
  const unit = bulk ? p.bulkUnit : p.unit;
  const cardRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`card product-card${revealed ? ' is-revealed' : ''}`}
    >
      <div className="card-top">
        <span className={`pill ${bulk ? 'pill-bulk' : 'pill-retail'}`}>
          {bulk ? 'Wholesale' : 'Retail'}
        </span>
        <span className="unit-badge">{unit}</span>
      </div>

      <div className="card-media real-photo">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          onError={(e) => {
            if (p.fallbackImg && e.currentTarget.src !== p.fallbackImg) {
              e.currentTarget.src = p.fallbackImg;
            }
          }}
        />
      </div>

      <div className="card-body">
        <span className="card-cat">{p.category}</span>
        <h3>{p.name}</h3>
      </div>

      <div className="card-foot">
        <span className="card-pack-note">{bulk ? 'Bulk pack' : 'Standard pack'}</span>
        <Link to="/contact" className="btn small card-action">
          Ask Rate →
        </Link>
      </div>
    </article>
  );
}
