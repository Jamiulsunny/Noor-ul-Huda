import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { JUZ_START_MAP } from '../../data/surahsMeta';
import { getJuzDetail } from '../../services/quran/quranService';
import { useApp } from '../../contexts/AppContext';

export default function JuzReaderPage() {
  const { juzId } = useParams();
  const navigate = useNavigate();
  const juzNum = Math.min(30, Math.max(1, Number(juzId) || 1));
  const { state } = useApp();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getJuzDetail(juzNum, state.bnEdition, state.enEdition)
      .then((res) => {
        if (active) {
          setData(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [juzNum, state.bnEdition, state.enEdition]);

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '960px' }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Link to="/quran" className="btn btn-outline btn-sm">← Quran Index</Link>
            <select value={juzNum} onChange={(e) => navigate(`/quran/juz/${e.target.value}`)}>
              {JUZ_START_MAP.map((j) => (
                <option key={j.juz} value={j.juz}>Juz {j.juz} — {j.nameEn} ({j.nameBn})</option>
              ))}
            </select>
          </div>
          <span className="badge">Para / Juz {juzNum} of 30</span>
        </div>

        {loading && <div className="card" style={{ padding: '3rem', textAlign: 'center' }}><div className="spinner" /></div>}
        {error && <div className="card" style={{ color: 'var(--color-danger)' }}>{error}</div>}

        {!loading && data && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.ayahs.map((ayah) => (
              <div key={ayah.number} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <Link to={`/quran/surah/${ayah.surahNumber}#ayah-${ayah.numberInSurah}`} className="badge">
                    {ayah.surahEnglishName} ({ayah.surahNumber}:{ayah.numberInSurah})
                  </Link>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Page {ayah.page}</span>
                </div>
                <p className="arabic-text" style={{ fontSize: 'var(--arabic-size)', marginBottom: '0.8rem' }}>{ayah.arabic}</p>
                {state.showBangla && <p className="bangla-text" style={{ fontSize: 'var(--bangla-size)', marginBottom: '0.5rem' }}>{ayah.bangla}</p>}
                {state.showEnglish && <p style={{ fontSize: 'var(--english-size)', color: 'var(--color-text-muted)' }}>{ayah.english}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
