
import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ name, quote, rating }) {
  return (
    <div className="testimonial-card">
      <Quote
        size={28}
        color="var(--accent-primary)"
        style={{ marginBottom: '14px', opacity: 0.8 }}
      />

      {rating && (
        <div
          style={{
            display: 'flex',
            gap: '3px',
            color: '#f59e0b',
            marginBottom: '14px',
          }}
          aria-label={`${rating} out of 5 stars`}
        >
          {[...Array(rating)].map((_, index) => (
            <Star
              key={index}
              size={16}
              fill="#f59e0b"
            />
          ))}
        </div>
      )}

      <p
        style={{
          margin: '0 0 20px',
          color: 'var(--text-secondary)',
          fontSize: '0.96rem',
          lineHeight: 1.8,
        }}
      >
        &ldquo;{quote}&rdquo;
      </p>

      <strong
        style={{
          fontSize: '0.95rem',
          color: 'var(--text-main)',
        }}
      >
        {name}
      </strong>
    </div>
  );
}
