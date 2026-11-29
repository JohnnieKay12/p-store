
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
// import Footer from '../components/Footer';

export default function SteeringLock() {
  const product = PRODUCTS_DATA.steeringLock;
  const [selectedPackageId, setSelectedPackageId] = useState('pack-2');

  const scrollToOrderForm = (packageId) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }

    const formEl = document.getElementById('order-form');

    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={product.themeClass}>
      <Header
        promoBanner={product.promoBanner}
        onOrderClick={() => scrollToOrderForm()}
        productName="STEERING LOCK"
        productSubtitle="VEHICLE SECURITY"
      />

      <HeroSection
        product={product}
        onOrderClick={() => scrollToOrderForm()}
      />



    `  {/* About Steering Lock */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              ABOUT STEERING LOCK
            </span>

            <h2 className="section-title">
              Get to Know Your Steering Lock
            </h2>

            <p className="section-subtitle">
              Discover how this physical vehicle security device is designed,
              its key components, and what you should know before purchasing.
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
      </section>`



      {/* Problem Awareness Section */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              {product.problem.eyebrow}
            </span>

            <h2 className="section-title">
              {product.problem.title}
            </h2>

            <p className="section-subtitle">
              {product.problem.description}
            </p>
          </div>

          <div className="problem-box">
            <ul className="checklist" style={{ marginTop: 0 }}>
              {product.problem.points.map((point) => (
                <li key={point}>
                  <AlertCircle
                    size={19}
                    color="var(--accent-primary)"
                    style={{ flexShrink: 0, marginTop: '2px' }}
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

      <ProductShowcase
        product={product}
        onOrderClick={() => scrollToOrderForm()}
      />

      {/* Features Section */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Key Highlights</span>
            <h2 className="section-title">
              Designed for Added Vehicle Security
            </h2>
          </div>

          <div className="grid-3">
            {product.features.map((feat) => (
              <FeatureCard key={feat.title} {...feat} />
            ))}
          </div>
        </div>
      </section>

      <IngredientsSection
        ingredients={product.ingredients}
        productName={product.name}
      />

      <BenefitsSection
        benefits={product.benefits}
        productName={product.name}
        onOrderClick={() => scrollToOrderForm()}
      />

      {/* How to Use & Safety */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Usage &amp; Safety</span>
            <h2 className="section-title">
              How to Use Your Steering Lock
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

      {/* Customer Testimonials */}
      {product.testimonials.length > 0 && (
        <section className="section section-muted">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Customer Feedback</span>
              <h2 className="section-title">What Customers Are Saying</h2>
            </div>

            <div className="grid-3">
              {product.testimonials.map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing & Packages */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Available Packages</span>

            <h2 className="section-title">
              Choose Your Steering Lock Package
            </h2>

            <p className="section-subtitle">
              Select your preferred package below to pre-fill your order form.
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

      <FAQSection faqs={product.faqs} />

      <OrderForm
        product={product}
        selectedPackageId={selectedPackageId}
        onSelectPackageId={setSelectedPackageId}
      />

      {/* Final CTA */}
      <section className="section section-white">
        <div className="container">
          <div className="final-cta-box">
            <h2 style={{ fontSize: '1.9rem', marginBottom: '12px' }}>
              Add an Extra Layer of Security to Your Vehicle
            </h2>

            <p
              style={{
                maxWidth: '600px',
                margin: '0 auto 24px',
                opacity: 0.94,
              }}
            >
              Choose your preferred Steering Lock package and submit your
              order details for confirmation.
            </p>

            <button
              type="button"
              onClick={() => scrollToOrderForm()}
              className="btn-primary btn-lg"
            >
              Order Steering Lock Now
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
          STEERING LOCK
        </h3>

        <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.8 }}>
          Product information and ordering.
        </p>
      </footer>


      
    </div>
  );
}
