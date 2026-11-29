import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { formatNaira } from '../data/products';

export default function PricingCard({ pkg, onSelectPackage }) {
  return (
    <div className={`pricing-card ${pkg.recommended ? 'recommended' : ''}`}>
      {pkg.badge && <span className="pricing-badge">{pkg.badge}</span>}

      <div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{pkg.name}</h3>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {pkg.quantityLabel}
        </p>

        <div className="pricing-price">{formatNaira(pkg.price)}</div>
        <div className="pricing-original">Regular: {formatNaira(pkg.originalPrice)}</div>

        <ul className="pricing-features">
          {pkg.features.map((feat) => (
            <li key={feat}>
              <CheckCircle2 size={17} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelectPackage(pkg.id)}
        className="btn-primary"
        style={{ width: '100%' }}
      >
        Order {pkg.name}
      </button>
    </div>
  );
}