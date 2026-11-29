import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function BenefitsSection({ benefits, productName, onOrderClick }) {
  return (
    <section className="section section-muted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Wellness Benefits</span>
          <h2 className="section-title">Why Customers Choose {productName}</h2>
          <p className="section-subtitle">
            Editable placeholder benefits focused on everyday comfort and wellness support.
          </p>
        </div>

        <div className="problem-box">
          <ul className="checklist" style={{ marginTop: 0 }}>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <CheckCircle2 size={20} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '28px', textAlign: 'center' }}>
            <button type="button" onClick={() => onOrderClick()} className="btn-primary">
              Claim Your {productName} Package Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}