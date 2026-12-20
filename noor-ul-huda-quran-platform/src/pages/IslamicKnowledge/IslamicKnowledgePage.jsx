import React from 'react';
import { ISLAMIC_ARTICLES } from '../../data/islamicContent';

export default function IslamicKnowledgePage() {
  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Islamic Knowledge Center (ইসলামিক জ্ঞান ভান্ডার)
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Essential Islamic guidance grounded in the Holy Quran and Sahih Sunnah with clear source citations.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {ISLAMIC_ARTICLES.map((art) => (
            <article key={art.id} className="card">
              <span className="badge" style={{ marginBottom: '0.55rem' }}>{art.category}</span>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{art.titleEn}</h2>
              <div className="bangla-text" style={{ fontSize: '1.05rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '0.9rem' }}>
                {art.titleBn}
              </div>

              <p className="bangla-text" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>{art.contentBn}</p>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>{art.contentEn}</p>

              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                Primary References: {art.references}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
