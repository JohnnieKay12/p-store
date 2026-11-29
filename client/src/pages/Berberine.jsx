
import React, { useState } from 'react';
import { AlertCircle, ShieldAlert, BookOpen } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ProductShowcase from '../components/ProductShowcase';
import FeatureCard from '../components/FeatureCard';
import IngredientsSection from '../components/IngredientsSection';
import BenefitsSection from '../components/BenefitsSection';
import TestimonialCard from '../components/TestimonialCard';
import PricingCard from '../components/PricingCard';
import FAQSection from '../components/FAQSection';
import OrderForm from '../components/OrderForm';

export default function Berberine() {
  // Berberine product information
  const product = PRODUCTS_DATA.berberine;

  const [selectedPackageId, setSelectedPackageId] = useState('pack-2');

  const scrollToOrderForm = (packageId) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }

    const formEl = document.getElementById('order-form');

    if (formEl) {
      formEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  if (!product) {
    return (
      <div style={{ padding: '50px 20px', textAlign: 'center' }}>
        <h2>Berberine product information not found.</h2>
        <p>Please configure PRODUCTS_DATA.berberine in your products data file.</p>
      </div>
    );
  }

  return (
    <div className={product.themeClass}>

      

      {/* Custom Berberine Header */}
      <Header
        promoBanner={product.promoBanner}
        onOrderClick={scrollToOrderForm}
      />

      {/* Hero Section */}
      <HeroSection
        product={product}
        onOrderClick={() => scrollToOrderForm()}
      />

      {/* Product Information / Problem Awareness */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              ABOUT BERBERINE
            </span>

            <h2 className="section-title">
              Get to Know Berberine 500mg
            </h2>

            <p className="section-subtitle">
              Discover the product, its ingredients, and the information
              you should know before purchasing.
            </p>
          </div>

          <div className="problem-box">
            <ul className="checklist" style={{ marginTop: 0 }}>
              {product.problem.points.map((point) => (
                <li key={point}>
                  <AlertCircle
                    size={19}
                    color="var(--accent-primary)"
                    style={{
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p
              style={{
                marginTop: '20px',
                marginBottom: 0,
                fontSize: '0.84rem',
                color: 'var(--text-muted)',
              }}
            >
              {product.problem.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Actual Berberine Product Showcase */}
      <ProductShowcase
        product={product}
        onOrderClick={() => scrollToOrderForm()}
      />

      {/* Product Features */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              PRODUCT HIGHLIGHTS
            </span>

            <h2 className="section-title">
              Berberine 500mg Product Details
            </h2>
          </div>

          <div className="grid-3">
            {product.features.map((feat) => (
              <FeatureCard
                key={feat.title}
                {...feat}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <IngredientsSection
        ingredients={product.ingredients}
        productName={product.name}
      />

      {/* Product Information */}
      <BenefitsSection
        benefits={product.benefits}
        productName={product.name}
        onOrderClick={() => scrollToOrderForm()}
      />

      {/* Usage and Safety */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              USAGE &amp; SAFETY
            </span>

            <h2 className="section-title">
              Important Information About {product.name}
            </h2>
          </div>

          <div className="grid-2">
            <div className="usage-card">
              <div className="feature-icon-wrap">
                <BookOpen size={22} />
              </div>

              <h3>Usage Instructions</h3>

              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                {product.usage.instructions}
              </p>
            </div>

            <div className="usage-card">
              <div className="feature-icon-wrap">
                <ShieldAlert size={22} />
              </div>

              <h3>Safety Information</h3>

              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                {product.usage.safety}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Feedback */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              CUSTOMER FEEDBACK
            </span>

            <h2 className="section-title">
              What Customers Are Saying
            </h2>

            <p className="section-subtitle">
              Customer testimonials can be added here once genuine,
              approved customer feedback is available.
            </p>
          </div>

          <div className="grid-3">
            {product.testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.name}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              SPECIAL OFFERS
            </span>

            <h2 className="section-title">
              Choose Your Berberine Package
            </h2>

            <p className="section-subtitle">
              Select your preferred package and proceed to the order form.
            </p>
          </div>

          <div className="grid-3">
            {product.packages.map((pkg) => (
              <PricingCard
                key={pkg.id}
                pkg={pkg}
                onSelectPackage={scrollToOrderForm}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FAQSection faqs={product.faqs} />

      {/* Order Form */}
      <OrderForm
        product={product}
        selectedPackageId={selectedPackageId}
        onSelectPackageId={setSelectedPackageId}
      />

      {/* Final Call To Action */}
      <section className="section section-white">
        <div className="container">
          <div className="final-cta-box">
            <h2
              style={{
                fontSize: '1.9rem',
                marginBottom: '12px',
              }}
            >
              Interested in Berberine 500mg?
            </h2>

            <p
              style={{
                maxWidth: '600px',
                margin: '0 auto 24px',
                opacity: 0.94,
              }}
            >
              Choose your preferred package and complete
              the order form to place your order.
            </p>

            <button
              type="button"
              onClick={() => scrollToOrderForm()}
              className="btn-primary btn-lg"
            >
              Order Berberine Now
            </button>
          </div>
        </div>
      </section>

      {/* No P-STORES Footer */}
      <footer
        style={{
          background: '#21152F',
          color: '#FFFFFF',
          textAlign: 'center',
          padding: '25px 15px',
        }}
      >
        <h3 style={{ margin: '0 0 8px', letterSpacing: '1px' }}>
          BERBERINE 500mg
        </h3>

        <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.8 }}>
          Product information and ordering.
        </p>
      </footer>

    </div>
  );
}
