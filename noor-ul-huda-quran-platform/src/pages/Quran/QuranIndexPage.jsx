import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Layers } from 'lucide-react';
import { SURAHS_META, JUZ_START_MAP } from '../../data/surahsMeta';
import { useApp } from '../../contexts/AppContext';

export default function QuranIndexPage() {
  const { state } = useApp();
  const isBn = state.uiLang === 'bn';

  const [tab, setTab] = useState('surah'); // 'surah' | 'juz'
  const [filter, setFilter] = useState('');
  const [revFilter, setRevFilter] = useState('ALL');

  const filteredSurahs = SURAHS_META.filter((s) => {
    const matchesSearch =
      s.englishName.toLowerCase().includes(filter.toLowerCase()) ||
      s.banglaName.includes(filter) ||
      s.meaningEn.toLowerCase().includes(filter.toLowerCase()) ||
      String(s.number) === filter.trim();
    const matchesRev = revFilter === 'ALL' || s.type.toUpperCase() === revFilter;
    return matchesSearch && matchesRev;
  });

  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{ marginBottom: '1.75rem' }}>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '0.4rem' }}>
            {isBn ? 'আল-কুরআনুল কারীম (১১৪ সূরা ও ৩০ পারা)' : 'The Holy Quran — Complete 114 Surahs & 30 Juz'}
          </h1>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Uthmani Hafs script (6,236 verses) with Bangla & English translations, audio recitation, and authentic Tafsir.
          </p>
        </div>

        {/* Controls */}
        <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setTab('surah')}
              className={`btn btn-sm ${tab === 'surah' ? 'btn-primary' : 'btn-outline'}`}
            >
              <BookOpen size={15} /> {isBn ? 'সূরা তালিকা (১১৪)' : 'Surahs (114)'}
            </button>
            <button
              onClick={() => setTab('juz')}
              className={`btn btn-sm ${tab === 'juz' ? 'btn-primary' : 'btn-outline'}`}
            >
              <Layers size={15} /> {isBn ? 'পারা / জুয (৩০)' : 'Juz / Para (30)'}
            </button>
          </div>

          {tab === 'surah' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', flex: '1 1 320px', justifyContent: 'flex-end' }}>
              <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: '340px' }}>
                <Search size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder={isBn ? 'সূরার নাম বা নম্বর লিখুন...' : 'Filter by Surah name or number...'}
                  style={{ width: '100%', paddingLeft: '2.3rem' }}
                />
              </div>
              <select value={revFilter} onChange={(e) => setRevFilter(e.target.value)} aria-label="Filter by Revelation">
                <option value="ALL">All (Meccan & Medinan)</option>
                <option value="MECCAN">Meccan (মাক্কী)</option>
                <option value="MEDINAN">Medinan (মাদানী)</option>
              </select>
            </div>
          )}
        </div>

        {/* Surah Grid */}
        {tab === 'surah' ? (
          <div className="grid-3">
            {filteredSurahs.map((s) => (
              <Link
                key={s.number}
                to={`/quran/surah/${s.number}`}
                className="card card-hover"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-primary-soft)',
                      color: 'var(--color-primary)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {s.number}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {s.englishName}
                    </div>
                    <div className="bangla-text" style={{ fontSize: '0.88rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                      {s.banglaName} • {s.meaningBn}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      {s.type} • {s.verses} Verses • Juz {s.juz.join(', ')}
                    </div>
                  </div>
                </div>
                <div className="arabic-text" style={{ fontSize: '1.4rem', color: 'var(--color-primary)', flexShrink: 0 }}>
                  {s.name}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* 30 Juz Grid */
          <div className="grid-3">
            {JUZ_START_MAP.map((j) => (
              <Link key={j.juz} to={`/quran/juz/${j.juz}`} className="card card-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className="badge">Juz / Para {j.juz}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    Starts {j.surah}:{j.ayah}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{j.nameEn}</div>
                <div className="bangla-text" style={{ fontSize: '0.92rem', color: 'var(--color-primary)' }}>
                  পারা {j.juz} — {j.nameBn}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
