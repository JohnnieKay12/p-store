import React from 'react';
import { X } from 'lucide-react';

export default function LegalModal({ type, onClose }) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ margin: 0 }}>
            {isPrivacy ? 'Privacy Policy (Placeholder)' : 'Terms & Conditions (Placeholder)'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: 'none', border: 'none', padding: '4px' }}
          >
            <X size={22} />
          </button>
        </div>

        {isPrivacy ? (
          <div style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', display: 'grid', gap: '12px' }}>
            <p>
              <strong>P-STORES</strong> respects your privacy. Information submitted through our order forms (such as your name, email address, phone number, and delivery address) is used solely to process and deliver your product order.
            </p>
            <p>
              We do not sell or rent your personal details to third parties. Replace this placeholder text with your official Privacy Policy before publishing.
            </p>
          </div>
        ) : (
          <div style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', display: 'grid', gap: '12px' }}>
            <p>
              By placing an order on <strong>P-STORES</strong>, you confirm that the contact and delivery details provided are accurate and that you are ready to receive your package upon delivery.
            </p>
            <p>
              All product descriptions and prices shown are subject to official confirmation by our customer support team. Replace this placeholder text with your official Terms &amp; Conditions before publishing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}