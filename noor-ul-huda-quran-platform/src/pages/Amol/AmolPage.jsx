import React, { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { DAILY_AMOL_DATA } from '../../data/islamicContent';
import { useApp } from '../../contexts/AppContext';

export default function AmolPage() {
  const { state, toggleAmolComplete } = useApp();
  const [selectedCat, setSelectedCat] = useState('ALL');

  const categories = ['ALL', ...new Set(DAILY_AMOL_DATA.map((a) => a.category))];
  const items = selectedCat === 'ALL' ? DAILY_AMOL_DATA : DAILY_AMOL_DATA.filter((a) => a.category === selectedCat);

  const completedCount = DAILY_AMOL_DATA.filter((a) => state.completedAmol.includes(a.id)).length;

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '940px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>Daily Amol & Sunnah Checklist (দৈনিক আমল)</h1>
            
          </div>
          <div className="card" style={{ padding: '0.75rem 1.15rem' }}>
            <strong>Today's Progress:</strong> {completedCount} / {DAILY_AMOL_DATA.length} Completed
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`btn btn-sm ${selectedCat === cat ? 'btn-primary' : 'btn-outline'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {items.map((item) => {
            const done = state.completedAmol.includes(item.id);
            return (
              <div
                key={item.id}
                className="card"
                style={{
                  borderColor: done ? 'var(--color-success)' : undefined,
                  backgroundColor: done ? 'var(--color-primary-soft)' : undefined
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div>
                    <span className="badge" style={{ marginBottom: '0.4rem' }}>{item.category} • {item.categoryBn}</span>
                    <h3 style={{ fontSize: '1.1rem' }}>{item.titleEn}</h3>
                    <div className="bangla-text" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{item.titleBn}</div>
                  </div>
                  <button
                    onClick={() => toggleAmolComplete(item.id)}
                    className={`btn btn-sm ${done ? 'btn-primary' : 'btn-outline'}`}
                  >
                    {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    <span>{done ? 'Completed' : 'Mark Done'}</span>
                  </button>
                </div>

                <p className="arabic-text" style={{ fontSize: '1.55rem', marginBottom: '0.65rem' }}>{item.arabic}</p>
                <p className="bangla-text" style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '0.4rem' }}>
                  <strong>উচ্চারণ:</strong> {item.pronunciationBn}
                </p>
                <p className="bangla-text" style={{ fontSize: '0.98rem', marginBottom: '0.4rem' }}>{item.bangla}</p>
                <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '0.6rem' }}>{item.english}</p>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  Reference: {item.reference}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
