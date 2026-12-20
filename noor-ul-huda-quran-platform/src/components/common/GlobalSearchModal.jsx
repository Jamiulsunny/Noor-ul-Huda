import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, ScrollText, HeartHandshake, BookMarked } from 'lucide-react';
import { SURAHS_META } from '../../data/surahsMeta';
import { DUAS_DATA, ISLAMIC_ARTICLES } from '../../data/islamicContent';
import { searchQuranText } from '../../services/quran/quranService';

export default function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [ayahMatches, setAyahMatches] = useState([]);
  const [searching, setSearching] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingSurahs = q
    ? SURAHS_META.filter(
        (s) =>
          s.englishName.toLowerCase().includes(q) ||
          s.banglaName.includes(q) ||
          s.meaningEn.toLowerCase().includes(q) ||
          String(s.number) === q
      ).slice(0, 6)
    : [];

  const matchingDuas = q
    ? DUAS_DATA.filter(
        (d) =>
          d.titleEn.toLowerCase().includes(q) ||
          d.titleBn.includes(q) ||
          d.english.toLowerCase().includes(q) ||
          d.bangla.includes(q)
      ).slice(0, 4)
    : [];

  const matchingArticles = q
    ? ISLAMIC_ARTICLES.filter(
        (a) =>
          a.titleEn.toLowerCase().includes(q) ||
          a.titleBn.includes(q)
      ).slice(0, 3)
    : [];

  const handleDeepQuranSearch = async (e) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    // Direct Surah:Ayah jump (e.g., "2:255")
    const colonMatch = query.trim().match(/^(\d{1,3}):(\d{1,3})$/);
    if (colonMatch) {
      onClose();
      navigate(`/quran/surah/${colonMatch[1]}#ayah-${colonMatch[2]}`);
      return;
    }
    setSearching(true);
    try {
      const results = await searchQuranText(query.trim(), 'en.sahih');
      setAyahMatches(results.slice(0, 8));
    } catch {
      setAyahMatches([]);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.55)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '4rem 1rem 1rem'
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{ width: '100%', maxWidth: '680px', maxHeight: '80vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleDeepQuranSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Surah, Ayah (e.g. 2:255), Quran keywords, Duas, Articles..."
              style={{ width: '100%', paddingLeft: '2.5rem' }}
            />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
          <button type="button" onClick={onClose} className="btn btn-outline"><X size={18} /></button>
        </form>

        {!q && (
          <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', padding: '0.75rem 0' }}>
            Tip: Type a Surah name (e.g., <strong>Al-Mulk</strong> or <strong>মুলক</strong>), an exact verse reference like <strong>2:255</strong>, or press <strong>Search</strong> to search across all 6,236 Quranic verses.
          </div>
        )}

        {matchingSurahs.length > 0 && (
          <div style={{ marginBottom: '1.1rem' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.45rem' }}>
              Surahs ({matchingSurahs.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {matchingSurahs.map((s) => (
                <button
                  key={s.number}
                  onClick={() => { onClose(); navigate(`/quran/surah/${s.number}`); }}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.6rem 0.85rem',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-surface-alt)',
                    textAlign: 'left'
                  }}
                >
                  <span>
                    <BookOpen size={15} style={{ display: 'inline', marginRight: '0.45rem', color: 'var(--color-primary)' }} />
                    <strong>{s.number}. {s.englishName}</strong> ({s.banglaName})
                  </span>
                  <span className="arabic-text" style={{ fontSize: '1.1rem' }}>{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {searching && <div className="spinner" style={{ margin: '1.25rem auto' }} />}

        {ayahMatches.length > 0 && (
          <div style={{ marginBottom: '1.1rem' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.45rem' }}>
              Quran Verse Matches ({ayahMatches.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {ayahMatches.map((m) => (
                <button
                  key={m.number}
                  onClick={() => { onClose(); navigate(`/quran/surah/${m.surahNumber}#ayah-${m.numberInSurah}`); }}
                  style={{
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-surface-alt)',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {m.surahName} ({m.surahNumber}:{m.numberInSurah})
                  </div>
                  <div style={{ fontSize: '0.88rem', marginTop: '0.2rem' }}>{m.text}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {matchingDuas.length > 0 && (
          <div style={{ marginBottom: '1.1rem' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.45rem' }}>
              Duas & Supplications ({matchingDuas.length})
            </div>
            {matchingDuas.map((d) => (
              <button
                key={d.id}
                onClick={() => { onClose(); navigate('/dua'); }}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-surface-alt)',
                  textAlign: 'left',
                  marginBottom: '0.4rem'
                }}
              >
                <HeartHandshake size={14} style={{ display: 'inline', marginRight: '0.4rem', color: 'var(--color-primary)' }} />
                <strong>{d.titleEn}</strong> — <span className="bangla-text">{d.titleBn}</span>
              </button>
            ))}
          </div>
        )}

        {matchingArticles.length > 0 && (
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '0.45rem' }}>
              Knowledge Articles
            </div>
            {matchingArticles.map((a) => (
              <button
                key={a.id}
                onClick={() => { onClose(); navigate('/islamic-knowledge'); }}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-surface-alt)',
                  textAlign: 'left',
                  marginBottom: '0.4rem'
                }}
              >
                <BookMarked size={14} style={{ display: 'inline', marginRight: '0.4rem', color: 'var(--color-primary)' }} />
                <strong>{a.titleEn}</strong>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
