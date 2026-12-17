'use client';

import { useEffect, useState } from 'react';

export function LegalIndex({ clauses }) {
  const [active, setActive] = useState(clauses[0].number);

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.slice(1);
      const current = clauses.find(({ number, anchor }) => hash === `section-${number}` || hash === anchor);
      setActive(current?.number ?? clauses[0].number);
    }

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [clauses]);

  return (
    <div className="legal-document-index" data-page-reveal="">
      <div className="row-between legal-index-heading">
        <h2 className="legal-label"><span className="status-dot" />Document Index</h2>
        <span className="mono">{clauses.length} Clauses</span>
      </div>
      <nav aria-label="Legal Clauses Index">
        {clauses.map(({ number, label }) => (
          <a key={number} href={`#section-${number}`} aria-current={number === active ? 'location' : undefined}>
            <span className="mono">{number}</span>{label}<span className="status-dot" />
          </a>
        ))}
      </nav>
    </div>
  );
}
