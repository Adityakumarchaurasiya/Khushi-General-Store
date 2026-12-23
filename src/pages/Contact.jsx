import { useState } from 'react';
import Seo from '../components/Seo';
import { store } from '../config/store';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('Retail');
  const [list, setList] = useState('');

  const items = [
    ['Call Owner', `${store.owner} • ${store.phone}`, 'Call now', `tel:${store.phone.replace(/\s/g, '')}`],
    ['WhatsApp', 'Send your item list for instant rate confirmation.', 'WhatsApp us', `https://wa.me/${store.whatsapp}`],
    ['Email', store.email, 'Write email', `mailto:${store.email}`],
    ['Visit Store', store.address, 'Open Maps', `https://maps.google.com/?q=${encodeURIComponent(store.address)}`],
  ];

  const buildInquiry = () => {
    const body = `Hello ${store.owner},\nName: ${name || 'Customer'}\nPhone: ${phone || 'Not provided'}\nOrder Type: ${mode}\n\nItems / Inquiry:\n${list || 'Please share today’s rates.'}`;
    return encodeURIComponent(body);
  };

  return (
    <section className="wrap">
      <Seo
        title={`Contact ${store.name} | Delar Chock, Chainpur — ${store.owner} (${store.phone})`}
        description={`Contact ${store.owner} at ${store.name}, ${store.address}. Call ${store.phone} or WhatsApp your kirana & wholesale order list. Open ${store.hours}.`}
        keywords="khushi general store contact, sandeep chaurasiya phone number, delar chock chainpur store address, kirana dukan near me contact"
      />
      <span className="eyebrow">Direct Desk • {store.owner} • {store.address}</span>
      <h1>Contact {store.name}</h1>
      <p className="lead">
        Call, WhatsApp, or send your shopping list below for today&apos;s retail or wholesale rate.
      </p>

      <div className="contact-layout">
        <div className="contact-cards">
          {items.map(([title, text, action, href]) => (
            <div className="card contact-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <a
                className="btn small"
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {action}
              </a>
            </div>
          ))}

          <div className="hours-strip">
            <strong>Opening Hours:</strong> {store.hours}
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(`https://wa.me/${store.whatsapp}?text=${buildInquiry()}`, '_blank', 'noreferrer');
          }}
        >
          <h2>Send Quick Order List</h2>
          <div className="form-row">
            <label>
              <span>Your Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Verma"
              />
            </label>
            <label>
              <span>Phone Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98XXXXXXXX"
              />
            </label>
          </div>

          <div className="mode-toggle" role="group" aria-label="Order type">
            {['Retail', 'Wholesale'].map((type) => (
              <button
                key={type}
                type="button"
                className="chip"
                aria-pressed={mode === type}
                onClick={() => setMode(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <label>
            <span>Items &amp; Quantities</span>
            <textarea
              rows={4}
              value={list}
              onChange={(e) => setList(e.target.value)}
              placeholder="e.g. 25 kg Rice, 10 kg Wheat atta, 2 litres Milk..."
              required
            />
          </label>

          <div className="actions" style={{ marginBottom: 0 }}>
            <button type="submit" className="btn">
              Send on WhatsApp
            </button>
            <a
              className="btn alt"
              href={`mailto:${store.email}?subject=${encodeURIComponent(
                `${mode} Inquiry - ${store.name}`
              )}&body=${buildInquiry()}`}
            >
              Send via Email
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
