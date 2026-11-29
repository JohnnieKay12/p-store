
import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HeroSection({ product, onOrderClick }) {
  const { hero } = product;

  return (
    <section className="hero-section">
      <div className="container hero-grid">

        {/* Product Introduction */}
        <div className="animate-fade-up">
          <span className="section-eyebrow">
            {hero.eyebrow}
          </span>

          <h1 className="hero-title">
            {hero.headline}
          </h1>

          <p className="hero-subtitle">
            {hero.subheadline}
          </p>

          <button
            type="button"
            onClick={onOrderClick}
            className="btn-primary btn-lg"
          >
            {hero.ctaText}
            <ArrowRight size={19} />
          </button>

          <p
            style={{
              marginTop: '12px',
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            {hero.offerNote}
          </p>

          {/* Trust Badges */}
          <div className="hero-trust-row">
            {hero.trustBadges.map((badge) => (
              <span key={badge} className="hero-trust-item">
                <CheckCircle2
                  size={16}
                  color="var(--accent-primary)"
                />
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Actual Product Image */}
        <div className="product-mockup-card animate-fade-up">
          <div className="hero-product-image">
            <img
              src={product.image}
              alt="Nature's Field Berberine 500mg bottle"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          </div>

          <p className="hero-image-caption">
            {hero.imageCaption}
          </p>
        </div>

      </div>
    </section>
  );
}
