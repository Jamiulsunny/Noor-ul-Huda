import React, { useState } from 'react';
import { Search, Bookmark, Copy, Share2 } from 'lucide-react';
import { DUAS_DATA } from '../../data/islamicContent';
import { useApp } from '../../contexts/AppContext';

export default function DuaPage() {
  const { toggleBookmark, isBookmarked, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');

  const categories = ['ALL', ...new Set(DUAS_DATA.map((d) => d.category))];

  const filtered = DUAS_DATA.filter((d) => {
    const matchesCat = category === 'ALL' || d.category === category;
    const q = search.toLowerCase();
    const matchesQ =
      d.titleEn.toLowerCase().includes(q) ||
      d.titleBn.includes(search) ||
      d.english.toLowerCase().includes(q) ||
      d.bangla.includes(search);
    return matchesCat && matchesQ;
  });

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '940px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Duas & Supplications Library (মাসনূন দোয়া সমূহ)
        </h1>
       

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', marginBottom: '0.9rem' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Duas by topic, Bangla or English..."
              style={{ width: '100%', paddingLeft: '2.4rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`btn btn-sm ${category === c ? 'btn-primary' : 'btn-outline'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {filtered.map((dua) => {
            const bookmarked = isBookmarked('dua', dua.id);
            return (
              <article key={dua.id} className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <span className="badge" style={{ marginBottom: '0.35rem' }}>{dua.category} • {dua.categoryBn}</span>
                    <h3 style={{ fontSize: '1.1rem' }}>{dua.titleEn}</h3>
                    <div className="bangla-text" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{dua.titleBn}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button
                      onClick={() =>
                        toggleBookmark({
                          type: 'dua',
                          id: dua.id,
                          title: dua.titleEn,
                          subtitle: dua.english.slice(0, 80),
                          link: '/dua'
                        })
                      }
                      className="btn btn-outline btn-sm"
                      style={{ color: bookmarked ? 'var(--color-primary)' : undefined }}
                    >
                      <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(`${dua.arabic}\n\n${dua.bangla}\n\n${dua.english}\n(${dua.reference})`);
                        showToast('Dua copied');
                      }}
                      className="btn btn-outline btn-sm"
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({ title: dua.titleEn, text: `${dua.arabic}\n${dua.english}` }).catch(() => {});
                        } else {
                          showToast('Copied for sharing');
                        }
                      }}
                      className="btn btn-outline btn-sm"
                    >
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>

                <p className="arabic-text" style={{ fontSize: '1.75rem', marginBottom: '0.85rem' }}>{dua.arabic}</p>
                <p className="bangla-text" style={{ fontSize: '0.93rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
                  <strong>উচ্চারণ:</strong> {dua.pronunciationBn}
                </p>
                <p className="bangla-text" style={{ fontSize: '1.02rem', marginBottom: '0.5rem' }}>
                  <strong>অর্থ:</strong> {dua.bangla}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: '0.65rem' }}>
                  {dua.english}
                </p>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  Authentic Reference: {dua.reference}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
