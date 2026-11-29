
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, ShieldCheck } from 'lucide-react';

import BrandLogo from '../components/BrandLogo';
import Footer from '../components/Footer';
import { PRODUCTS_DATA, formatNaira } from '../data/products';

export default function Home() {
  const products = [
    PRODUCTS_DATA.berberine,
    PRODUCTS_DATA.steeringLock,
  ].filter(Boolean);

  return (
    <div className="home-page">

      {/* HEADER */}
      <header className="site-header home-header">
        <div className="container header-inner">
          <BrandLogo />

          <div className="home-header-label">
            <ShieldCheck size={17} />
            <span>Official Storefront</span>
          </div>
        </div>
      </header>

      <main className="home-main">

        {/* HERO */}
        <section className="home-hero">
          <div className="container">
            <div className="home-hero-content">
              <span className="home-eyebrow">
                WELCOME TO P-STORES
              </span>

              <h1>
                Quality Products.
                <br />
                <span>Convenient Shopping.</span>
              </h1>

              <p>
                Discover our featured wellness and care products.
                Explore product information, compare available packages,
                and place your order conveniently.
              </p>

              <div className="home-hero-trust">
                <span>
                  <PackageCheck size={17} />
                  Featured Products
                </span>

                <span>
                  <ShieldCheck size={17} />
                  Convenient Ordering
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="home-products-section">
          <div className="container">

            <div className="home-section-heading">
              <div>
                <span className="home-eyebrow">OUR COLLECTION</span>
                <h2>Featured Products</h2>
                <p>
                  Choose a product to explore its details and available offers.
                </p>
              </div>

              <span className="home-product-count">
                {products.length} Products
              </span>
            </div>

            <div className="home-product-grid">
              {products.map((item) => (
                <article
                  key={item.id}
                  className={`home-product-card ${item.themeClass}`}
                >
                  <div className="home-product-top">
                    <span className="home-product-category">
                      {item.category}
                    </span>

                    <span className="home-product-icon">
                      <PackageCheck size={23} />
                    </span>
                  </div>

                  <div className="home-product-content">
                    <h3>{item.name}</h3>

                    <p>{item.hero.subheadline}</p>

                    <div className="home-product-price">
                      <span>Starting from</span>
                      <strong>
                        {formatNaira(item.packages[0].price)}
                      </strong>
                    </div>
                  </div>

                  <Link
                    to={item.route}
                    className="home-product-button"
                  >
                    Explore Product
                    <ArrowRight size={18} />
                  </Link>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* BOTTOM TRUST SECTION */}
        <section className="home-bottom-section">
          <div className="container">
            <div className="home-bottom-content">
              <div>
                <span className="home-eyebrow">SHOP WITH CONFIDENCE</span>
                <h2>Find the product you're looking for.</h2>
                <p>
                  View product information, select your preferred package,
                  and submit your order through our convenient ordering process.
                </p>
              </div>

              <PackageCheck size={48} />
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
