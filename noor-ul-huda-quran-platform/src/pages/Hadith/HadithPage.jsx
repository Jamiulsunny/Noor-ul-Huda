import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Bookmark, Copy, Search } from 'lucide-react';
import { HADITH_COLLECTIONS, getHadithRange, getHadithByNumber } from '../../services/hadith/hadithService';
import { useApp } from '../../contexts/AppContext';

export default function HadithPage() {
  const { collectionId } = useParams();
  const navigate = useNavigate();
  const activeCol = collectionId || 'bukhari';
  const colMeta = HADITH_COLLECTIONS.find((c) => c.id === activeCol) || HADITH_COLLECTIONS[0];

  const { toggleBookmark, isBookmarked, showToast } = useApp();

  const [hadiths, setHadiths] = useState([]);
  const [startNum, setStartNum] = useState(1);
  const [jumpNum, setJumpNum] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getHadithRange(activeCol, startNum, 8)
      .then((list) => {
        if (active) {
          setHadiths(list);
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
  }, [activeCol, startNum]);

  const handleJump = async (e) => {
    e.preventDefault();
    const num = Number(jumpNum);
    if (!num || num < 1) return;
    setLoading(true);
    setError(null);
    try {
      const single = await getHadithByNumber(activeCol, num);
      setHadiths([single]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '960px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Authentic Hadith Library (হাদীস ভান্ডার)
        </h1>
        

        {/* Collection Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.25rem' }}>
          {HADITH_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              onClick={() => {
                setStartNum(1);
                navigate(`/hadith/${col.id}`);
              }}
              className={`btn btn-sm ${activeCol === col.id ? 'btn-primary' : 'btn-outline'}`}
            >
              {col.nameEn} ({col.nameBn})
            </button>
          ))}
        </div>

        {/* Jump to Hadith Number */}
        <form onSubmit={handleJump} className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              type="number"
              min={1}
              value={jumpNum}
              onChange={(e) => setJumpNum(e.target.value)}
              placeholder={`Enter Hadith number in ${colMeta.nameEn}...`}
              style={{ width: '100%', paddingLeft: '2.3rem' }}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm">Find Hadith</button>
          <button type="button" onClick={() => setStartNum(1)} className="btn btn-outline btn-sm">Reset List</button>
        </form>

        {loading && <div className="card" style={{ padding: '3rem', textAlign: 'center' }}><div className="spinner" /></div>}
        {error && <div className="card" style={{ color: 'var(--color-danger)' }}>{error}</div>}

        {!loading && !error && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            {hadiths.map((h) => {
              const bmId = `${h.collectionId}-${h.hadithNumber}`;
              const bookmarked = isBookmarked('hadith', bmId);
              const gradeLabel = h.grades?.[0]?.grade || (h.collectionId === 'bukhari' || h.collectionId === 'muslim' ? 'Sahih (Agreed Canonical Collection)' : 'See source grade');

              return (
                <article key={bmId} className="card">
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                      <span className="badge">{h.collectionNameEn} #{h.hadithNumber}</span>
                      <span className="badge badge-gold">{gradeLabel}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        onClick={() =>
                          toggleBookmark({
                            type: 'hadith',
                            id: bmId,
                            title: `${h.collectionNameEn} #${h.hadithNumber}`,
                            subtitle: h.english.slice(0, 90),
                            link: `/hadith/${h.collectionId}`
                          })
                        }
                        className="btn btn-outline btn-sm"
                        style={{ color: bookmarked ? 'var(--color-primary)' : undefined }}
                      >
                        <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(`${h.arabic}\n\n${h.bangla}\n\n${h.english}\n— ${h.collectionNameEn} #${h.hadithNumber}`);
                          showToast('Hadith copied');
                        }}
                        className="btn btn-outline btn-sm"
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </div>

                  {h.arabic && (
                    <p className="arabic-text" style={{ fontSize: '1.6rem', marginBottom: '0.85rem' }}>
                      {h.arabic}
                    </p>
                  )}

                  {h.bangla && (
                    <p className="bangla-text" style={{ fontSize: '1.04rem', marginBottom: '0.65rem' }}>
                      {h.bangla}
                    </p>
                  )}

                  {h.english && (
                    <p style={{ fontSize: '0.96rem', color: 'var(--color-text-muted)' }}>
                      {h.english}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.75rem' }}>
          <button
            disabled={startNum <= 1}
            onClick={() => setStartNum((n) => Math.max(1, n - 8))}
            className="btn btn-outline"
          >
            ← Previous Hadiths
          </button>
          <button
            onClick={() => setStartNum((n) => n + 8)}
            className="btn btn-primary"
          >
            Next Hadiths →
          </button>
        </div>
      </div>
    </div>
  );
}
