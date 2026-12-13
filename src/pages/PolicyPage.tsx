import React from 'react';
import { useParams } from 'react-router-dom';

const POLICY_COPY: Record<string, { title: string; body: string[] }> = {
  shipping: {
    title: 'Shipping Policy',
    body: [
      'Ready-to-ship couture pieces are dispatched within 3–5 business days across India with insured courier tracking.',
      'Bespoke bridal lehengas, custom blouses, and made-to-measure orders typically require 3–6 weeks of hand embroidery and tailoring before dispatch.',
    ],
  },
  returns: {
    title: 'Return & Alteration Policy',
    body: [
      'Because bespoke and custom-tailored bridal garments are crafted specifically to your measurements, they are not eligible for cash refunds.',
      'Complimentary studio alterations are offered on custom orders to ensure a flawless fit.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'THE CLOSET BY ARCHANA respects your privacy. Customer contact details, measurements, and delivery addresses are used strictly for order fulfillment and atelier consultations.',
      'We never store raw credit or debit card numbers.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'All hand-embroidered textiles carry natural artisanal variations inherent to handloom weaving and zardozi craftsmanship.',
      'Online payments are processed through secure payment gateways when configured.',
    ],
  },
};

export const PolicyPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const policy = POLICY_COPY[type || 'shipping'] || POLICY_COPY.shipping;

  return (
    <div className="page-container">
      <div className="page-hero-banner">
        <span className="eyebrow-label">THE CLOSET BY ARCHANA</span>
        <h1 className="page-title">{policy.title}</h1>
      </div>
      <div className="couture-form-card policy-card">
        {policy.body.map((para, i) => (
          <p key={i} className="editorial-copy">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
};

