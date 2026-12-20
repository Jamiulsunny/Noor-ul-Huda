import React, { useState, useEffect } from 'react';
import { SURAHS_META } from '../../data/surahsMeta';
import { getSurahDetail, getAyahTafsir } from '../../services/quran/quranService';

export default function TafsirPage() {
  const [surahNum, setSurahNum] = useState(1);
  const [ayahNum, setAyahNum] = useState(1);
  const [tafsirId, setTafsirId] = useState(166);
  const [ayahInfo, setAyahInfo] = useState(null);
  const [tafsir, setTafsir] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const meta = SURAHS_META.find((s) => s.number === surahNum);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([
      getSurahDetail(surahNum),
      getAyahTafsir(surahNum, ayahNum, tafsirId)
    ])
      .then(([sData, tData]) => {
        if (!active) return;
        const found = sData.ayahs.find((a) => a.numberInSurah === ayahNum) || sData.ayahs[0];
        setAyahInfo(found);
        setTafsir(tData);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });
    return () => { active = false; };
  }, [surahNum, ayahNum, tafsirId]);

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '920px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Authentic Quran Tafsir & Explanation
        </h1>
        

        <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <select
            value={surahNum}
            onChange={(e) => {
              setSurahNum(Number(e.target.value));
              setAyahNum(1);
            }}
          >
            {SURAHS_META.map((s) => (
              <option key={s.number} value={s.number}>{s.number}. {s.englishName} ({s.banglaName})</option>
            ))}
          </select>

          <select value={ayahNum} onChange={(e) => setAyahNum(Number(e.target.value))}>
            {Array.from({ length: meta.verses }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>Ayah {n}</option>
            ))}
          </select>

          <select value={tafsirId} onChange={(e) => setTafsirId(Number(e.target.value))}>
            <option value={166}>Bangla — Tafsir Abu Bakr Zakaria</option>
            <option value={164}>Bangla — Tafsir Ibn Kathir</option>
            <option value={169}>English — Tafsir Ibn Kathir</option>
          </select>
        </div>

        {loading && <div className="card" style={{ padding: '3rem', textAlign: 'center' }}><div className="spinner" /></div>}
        {error && <div className="card" style={{ color: 'var(--color-danger)' }}>{error}</div>}

        {!loading && !error && ayahInfo && tafsir && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="badge">Surah {meta.englishName} ({surahNum}:{ayahNum})</span>
              <span className="badge badge-gold">Source: {tafsir.resourceName}</span>
            </div>

            <p className="arabic-text" style={{ fontSize: '1.9rem', marginBottom: '0.85rem' }}>{ayahInfo.arabic}</p>
            <p className="bangla-text" style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{ayahInfo.bangla}</p>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
              {ayahInfo.english}
            </p>

            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.65rem', color: 'var(--color-primary)' }}>
              Scholarly Explanation ({tafsir.resourceName})
            </h3>
            <div
              className="bangla-text"
              style={{ fontSize: '1rem', lineHeight: 1.85 }}
              dangerouslySetInnerHTML={{ __html: tafsir.text }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
