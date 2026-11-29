
import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function ProductShowcase({ product, onOrderClick }) {
  const { introduction, name, image } = product;

  return (
    <section className="section section-white">
      <div className="container hero-grid">

        {/* Actual Berberine Product Image */}
        <div className="product-mockup-card">
          <div className="showcase-product-image">
            <img
              src={image}
              alt="Nature's Field Berberine 500mg product bottle"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          </div>

          <p className="showcase-image-caption">
            {name}
          </p>
        </div>

        {/* Product Introduction */}
        <div>
          <span className="section-eyebrow">
            {introduction.eyebrow}
          </span>

          <h2 className="section-title">
            {introduction.title}
          </h2>

          <p
            style={{
              color: 'var(--text-secondary)',
              marginBottom: '20px',
            }}
          >
            {introduction.description}
          </p>

          {/* Product Highlights */}
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: '0 0 26px',
              display: 'grid',
              gap: '12px',
            }}
          >
            {introduction.highlights.map((item) => (
              <li
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontWeight: 500,
                }}
              >
                <CheckCircle2
                  size={18}
                  color="var(--accent-primary)"
                  style={{ flexShrink: 0 }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onOrderClick}
            className="btn-primary"
          >
            Order {name} Now
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
