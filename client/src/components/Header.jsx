
import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function Header({
  promoBanner,
  onOrderClick,
  productName = 'BERBERINE',
  productSubtitle = '500mg',
}) {
  return (
    <header className="site-header">

      {promoBanner && (
        <div className="header-promo-bar">
          {promoBanner}
        </div>
      )}

      <div className="container header-inner">

        <div className="header-brand">
          <span className="header-brand-name">
            {productName}
          </span>

          {productSubtitle && (
            <span className="header-brand-strength">
              {productSubtitle}
            </span>
          )}
        </div>

        <div className="header-actions">
          <button
            type="button"
            onClick={onOrderClick}
            className="btn-primary btn-sm"
            aria-label={`Scroll to ${productName} order form`}
          >
            <ShoppingBag size={16} />
            Order Now
          </button>
        </div>

      </div>
    </header>
  );
}
