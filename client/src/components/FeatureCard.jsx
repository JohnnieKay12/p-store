import React from 'react';
import { ShieldCheck, Leaf, Clock, Eye, Sparkles, Sun, Check } from 'lucide-react';

const ICON_MAP = {
  ShieldCheck,
  Leaf,
  Clock,
  Eye,
  Sparkles,
  Sun,
};

export default function FeatureCard({ title, description, icon }) {
  const IconComponent = ICON_MAP[icon] || Check;

  return (
    <div className="feature-card">
      <div className="feature-icon-wrap">
        <IconComponent size={24} />
      </div>
      <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{title}</h3>
      <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
        {description}
      </p>
    </div>
  );
}