import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import Footer from '../components/Footer';
import { formatNaira } from '../data/products';

export default function ThankYou() {
  const location = useLocation();
  const order = location.state?.order;
  const returnRoute = location.state?.returnRoute || '/';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="site-header">
        <div className="container header-inner">
          <BrandLogo />
        </div>
      </header>

      <main style={{ flex: 1 }} className="container">
        <div className="thank-you-card animate-fade-up">
          <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '9999px', background: '#dcfce7', color: '#15803d', marginBottom: '18px' }}>
            <CheckCircle2 size={46} />
          </div>

          <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>Thank You for Your Order!</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 12px' }}>
            Your order request has been received. Our P-STORES customer support team will contact you shortly via phone or WhatsApp to confirm your order and delivery details.
          </p>

          {order ? (
            <div className="thank-you-details">
              <div className="order-summary-row">
                <span>Order Reference:</span>
                <strong>{order.orderReference}</strong>
              </div>
              <div className="order-summary-row">
                <span>Product Ordered:</span>
                <strong>{order.productName}</strong>
              </div>
              <div className="order-summary-row">
                <span>Selected Package:</span>
                <strong>{order.packageName}</strong>
              </div>
              <div className="order-summary-row">
                <span>Quantity:</span>
                <strong>{order.quantity}</strong>
              </div>
              <div className="order-summary-row order-summary-total">
                <span>Total Amount:</span>
                <span>{formatNaira(order.totalAmount)}</span>
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: '20px 0' }}>
              If you just placed an order, please keep your phone nearby for our confirmation call.
            </p>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
            <Link to={returnRoute} className="btn-primary">
              <ArrowLeft size={18} />
              Back to Product Page
            </Link>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '14px 24px',
                borderRadius: '9999px',
                border: '1px solid var(--border-light)',
                fontWeight: 600,
              }}
            >
              P-STORES Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}