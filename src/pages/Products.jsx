import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { store } from '../config/store';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('cat') || '';
  const bulk = params.get('mode') === 'wholesale';

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const list = products.filter(
    (p) =>
      (!cat || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase())
  );

  const chip = (label, on, click) => (
    <button key={label} type="button" className="chip" aria-pressed={on} onClick={click}>
      {label}
    </button>
  );

  return (
    <section className="wrap">
      <Seo
        title={`Products & Wholesale Rates | ${store.name} — Delar Chock, Chainpur`}
        description={`Browse retail & wholesale kirana products at ${store.name} (${store.owner} dukan) in ${store.address}: rice, wheat atta, cooking oil, spices, vegetables, dairy, biscuits & daily needs.`}
        keywords="khushi general store products, kirana dukan rate list, wholesale grocery chainpur, delar chock store items, sandeep chaurasiya shop products"
      />
      <h1>Our products</h1>
      <p className="lead">
        Choose retail packs or wholesale quantities. Rates can change, so please confirm before
        a large order.
      </p>

      <div className="filter-bar">
        <div className="mode-toggle" role="group" aria-label="Pricing mode">
          {chip('Retail', !bulk, () => set('mode', ''))}
          {chip('Wholesale', bulk, () => set('mode', 'wholesale'))}
        </div>

        <div className="filter-controls">
          <label className="select-wrap">
            <span className="sr-only">Filter by category</span>
            <select
              className="cat-select"
              value={cat}
              onChange={(e) => set('cat', e.target.value)}
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <input
            type="search"
            className="filter-search"
            value={q}
            onChange={(e) => set('q', e.target.value)}
            placeholder="Search by name"
            aria-label="Search by name"
          />
        </div>
      </div>

      <div className="grid products-grid">
        {list.map((p) => (
          <ProductCard key={p.name} p={p} bulk={bulk} />
        ))}
      </div>

      {!list.length && (
        <p>Nothing matches that search. Try another name, or call us to ask if we stock it.</p>
      )}
    </section>
  );
}
