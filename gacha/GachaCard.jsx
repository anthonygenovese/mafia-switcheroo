// GachaCard.jsx — reusable card component for the gacha section
import React from 'react';
import './typefont.css';
import './gacha-layout.css';

/**
 * GachaCard
 * Props:
 *  - title (string): card heading
 *  - lede (string): optional subhead
 *  - children: card body content
 *  - highlight (bool): purple border accent
 *  - mono (bool): mono label styling
 *  - onActivate (func): optional callback for the activate button
 */
export default function GachaCard({ title, lede, children, highlight = false, mono = false, onActivate }) {
  const cardClass = [
    'gacha-section__card',
    highlight ? 'gacha-section__card--highlight' : '',
  ].filter(Boolean).join(' ');

  return (
    <article className={cardClass} role="region" aria-label={title || 'Gacha card'}>
      {title && <h2 className={mono ? 'mono' : ''}>{title}</h2>}
      {lede && <p className="lede">{lede}</p>}
      <div className="gacha-section__card-body">{children}</div>
      {onActivate && (
        <button className="btn accent" onClick={onActivate} type="button">
          Activate
        </button>
      )}
    </article>
  );
}
