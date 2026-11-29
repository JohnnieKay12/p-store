import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { NIGERIAN_STATES, formatNaira } from '../data/products';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export default function OrderForm({ product, selectedPackageId, onSelectPackageId }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    state: '',
    city: '',
    address: '',
    quantity: 1,
    additionalInfo: '',
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activePackage =
    product.packages.find((pkg) => pkg.id === selectedPackageId) || product.packages[1];

  const quantity = Math.max(1, Number(formData.quantity) || 1);
  const subtotal = activePackage.price * quantity;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errorMsg) setErrorMsg('');
  };

  const validateForm = () => {
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      return 'Please enter a valid phone number.';
    }
    if (!formData.state) {
      return 'Please select your delivery state.';
    }
    if (!formData.city.trim()) {
      return 'Please enter your city or town.';
    }
    if (!formData.address.trim() || formData.address.trim().length < 5) {
      return 'Please enter your full delivery address.';
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return 'Quantity must be between 1 and 20.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          packageId: activePackage.id,
          quantity,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          whatsapp: formData.whatsapp.trim(),
          state: formData.state,
          city: formData.city.trim(),
          address: formData.address.trim(),
          additionalInfo: formData.additionalInfo.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your order. Please try again.');
      }

      navigate('/thank-you/', {
        state: {
          order: data.order,
          returnRoute: product.route,
        },
      });
    } catch (err) {
      setErrorMsg(err.message || 'Network error. Please check your connection and try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <section id="order-form" className="section order-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Fast Order Form</span>
          <h2 className="section-title">Order {product.name} Now</h2>
          <p className="section-subtitle">
            Complete the form below to request your {product.name} package. No online payment required—our team will call to confirm your delivery.
          </p>
        </div>

        <form className="order-wrapper" onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: '18px', fontWeight: 700, fontSize: '0.98rem' }}>
            1. Select Your {product.name} Package *
          </div>

          <div className="package-selector-grid">
            {product.packages.map((pkg) => {
              const isSelected = pkg.id === activePackage.id;
              return (
                <button
                  type="button"
                  key={pkg.id}
                  onClick={() => onSelectPackageId(pkg.id)}
                  className={`package-option ${isSelected ? 'selected' : ''}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.96rem' }}>{pkg.name}</strong>
                    {isSelected && <CheckCircle2 size={18} color="var(--accent-primary)" />}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '4px 0' }}>
                    {pkg.quantityLabel}
                  </div>
                  <div style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
                    {formatNaira(pkg.price)}
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ margin: '24px 0 16px', fontWeight: 700, fontSize: '0.98rem' }}>
            2. Delivery &amp; Contact Details
          </div>

          {errorMsg && <div className="alert-error" role="alert">{errorMsg}</div>}

          <div className="form-grid form-grid-2">
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">Full Name *</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="form-control"
                placeholder="e.g. Chinedu Okafor"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control"
                placeholder="e.g. chinedu@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">Phone Number *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="form-control"
                placeholder="e.g. 08012345678"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="whatsapp" className="form-label">WhatsApp Number (Optional)</label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                className="form-control"
                placeholder="e.g. 08012345678"
                value={formData.whatsapp}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="state" className="form-label">State *</label>
              <select
                id="state"
                name="state"
                className="form-control"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="">Select your state...</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="city" className="form-label">City / Town *</label>
              <input
                id="city"
                name="city"
                type="text"
                className="form-control"
                placeholder="e.g. Ikeja"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-grid" style={{ marginTop: '16px' }}>
            <div className="form-group">
              <label htmlFor="address" className="form-label">Full Delivery Address *</label>
              <input
                id="address"
                name="address"
                type="text"
                className="form-control"
                placeholder="House number, street name, nearest landmark"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-grid form-grid-2">
              <div className="form-group">
                <label htmlFor="quantity" className="form-label">Quantity (Sets) *</label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  max="20"
                  className="form-control"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="additionalInfo" className="form-label">Additional Information (Optional)</label>
                <input
                  id="additionalInfo"
                  name="additionalInfo"
                  type="text"
                  className="form-control"
                  placeholder="Preferred delivery time or landmark"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="order-summary-box">
            <div className="order-summary-row">
              <span>Product:</span>
              <strong>{product.name}</strong>
            </div>
            <div className="order-summary-row">
              <span>Selected Package:</span>
              <strong>{activePackage.name}</strong>
            </div>
            <div className="order-summary-row">
              <span>Package Unit Price:</span>
              <span>{formatNaira(activePackage.price)}</span>
            </div>
            <div className="order-summary-row">
              <span>Quantity:</span>
              <span>{quantity}</span>
            </div>
            <div className="order-summary-row order-summary-total">
              <span>Total Order Amount:</span>
              <span>{formatNaira(subtotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary btn-lg"
            style={{ width: '100%' }}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="spin" />
                Processing Your Order...
              </>
            ) : (
              <>
                <Lock size={18} />
                Complete Order ({formatNaira(subtotal)})
              </>
            )}
          </button>

          <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '12px', marginBottom: 0 }}>
            Please ensure you are available to receive your package within 1–3 business days.
          </p>
        </form>
      </div>
    </section>
  );
}