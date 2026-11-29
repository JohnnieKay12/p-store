
import React from 'react';
import { FlaskConical } from 'lucide-react';

export default function IngredientsSection({ ingredients, productName }) {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">PRODUCT DETAILS</span>

          <h2 className="section-title">
            Key Details About {productName}
          </h2>

          <p className="section-subtitle">
            Explore the important ingredients, components and product
            information before placing your order.
          </p>
        </div>

        <div className="grid-3">
          {ingredients.map((item) => (
            <div key={item.name} className="feature-card">
              <div className="feature-icon-wrap">
                <FlaskConical size={22} />
              </div>

              <h3
                style={{
                  fontSize: '1.08rem',
                  marginBottom: '8px',
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  margin: 0,
                  color: 'var(--text-secondary)',
                  fontSize: '0.94rem',
                }}
              >
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
