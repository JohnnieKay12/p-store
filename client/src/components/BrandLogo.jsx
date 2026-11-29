
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/' }) {
  const [imageError, setImageError] = useState(false);

  return (
    <Link to={to} className="brand-logo" aria-label="P-STORES Home">
      {!imageError ? (
        <img
          src="/images/p-stores-logo.png"
          alt="P-STORES"
          className="brand-logo-image"
          onError={() => setImageError(true)}
        />
      ) : (
        <>
          <span className="brand-logo-badge">P</span>
          <span>P-STORES</span>
        </>
      )}
    </Link>
  );
}
