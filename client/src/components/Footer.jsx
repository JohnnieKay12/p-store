
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Mail,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';

import BrandLogo from './BrandLogo';
import LegalModal from './LegalModal';

export default function Footer() {
  const [legalType, setLegalType] = useState(null);

  return (
    <>
      <footer className="site-footer home-footer">
        <div className="container">

          <div className="footer-grid">

            {/* BRAND */}
            <div className="footer-brand-column">
              <BrandLogo />

              <p className="footer-description">
                Welcome to P-STORES. Explore our featured wellness
                and personal care products, discover product information,
                and enjoy a convenient ordering experience.
              </p>

              <div className="footer-trust">
                <ShieldCheck size={17} />
                <span>Convenient Online Shopping</span>
              </div>
            </div>

            {/* PRODUCTS */}
            <div className="footer-column">
              <h4>Explore Products</h4>

              <div className="footer-links">
                <Link to="/berberine/">
                  Berberine 500mg
                  <ArrowRight size={15} />
                </Link>

                <Link to="/steering-lock/">
                  STEERING LOCK
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* INFORMATION */}
            <div className="footer-column">
              <h4>Customer Information</h4>

              <div className="footer-links">
                <button
                  type="button"
                  onClick={() => setLegalType('privacy')}
                >
                  Privacy Policy
                </button>

                <button
                  type="button"
                  onClick={() => setLegalType('terms')}
                >
                  Terms & Conditions
                </button>
              </div>
            </div>

            {/* ORDERING */}
            <div className="footer-column">
              <h4>Shopping Assistance</h4>

              <p className="footer-shopping-text">
                Need a product? Visit its dedicated page to view
                available packages and submit your order.
              </p>

              <Link to="/" className="footer-shop-link">
                Explore Store
                <ShoppingBag size={17} />
              </Link>
            </div>

          </div>

          <div className="footer-disclaimer">
            <strong>Important Information</strong>
            <p>
              Product information on this website is provided for
              general informational purposes. Dietary supplements
              are not substitutes for professional medical advice,
              diagnosis or treatment. Always consult a qualified
              healthcare professional when necessary.
            </p>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} P-STORES. All rights reserved.
            </span>

            <span className="footer-bottom-note">
              Your convenience, our priority.
            </span>
          </div>

        </div>
      </footer>

      <LegalModal
        type={legalType}
        onClose={() => setLegalType(null)}
      />
    </>
  );
}
