import { useState } from 'react';

export default function CreativeCard({ creative }) {
  const [copied, setCopied] = useState(false);

  const copyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(creative, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const { variation_id, inputs, creative: copy } = creative;

  return (
    <div className="creative-card">
      <div className="card-header">
        <span className="variation-badge">{variation_id}</span>
        <span className="product-tag">{inputs.product_name}</span>
        <button className="copy-btn" onClick={copyJSON}>
          {copied ? '✓ Copied' : 'Copy JSON'}
        </button>
      </div>

      <div className="card-body">
        <div className="copy-field">
          <label>Headline</label>
          <p className="copy-headline">{copy.headline}</p>
        </div>

        <div className="copy-field">
          <label>Primary Text</label>
          <p className="copy-primary">{copy.primary_text}</p>
        </div>

        <div className="copy-field">
          <label>Description</label>
          <p className="copy-description">{copy.description}</p>
        </div>
      </div>

      <div className="card-meta">
        <span>Audience: {inputs.audience_segment}</span>
        <span>Pain Point: {inputs.pain_point}</span>
        <span>Outcome: {inputs.desired_outcome}</span>
      </div>
    </div>
  );
}
