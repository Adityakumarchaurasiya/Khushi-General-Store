import { useEffect } from 'react';

/**
 * Updates document title and meta tags per route for SPA SEO.
 */
export default function Seo({ title, description, keywords }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const setMeta = (name, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('keywords', keywords);
  }, [title, description, keywords]);

  return null;
}
