import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Bookmark, StickyNote } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function BookmarksPage() {
  const { state, toggleBookmark, saveNote } = useApp();
  const noteEntries = Object.entries(state.notes);

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '900px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '1.5rem' }}>
          Saved Bookmarks & Personal Study Notes
        </h1>

        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
          <Bookmark size={18} style={{ display: 'inline', marginRight: '0.4rem' }} /> Bookmarks ({state.bookmarks.length})
        </h2>

        {state.bookmarks.length === 0 ? (
          <div className="card" style={{ marginBottom: '2rem', color: 'var(--color-text-muted)' }}>
            No bookmarks saved yet. Bookmark Ayahs, Hadiths, or Duas while reading to access them here anytime.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {state.bookmarks.map((bm) => (
              <div key={`${bm.type}-${bm.id}`} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div>
                  <span className="badge" style={{ textTransform: 'uppercase', marginBottom: '0.3rem' }}>{bm.type}</span>
                  <div>
                    <Link to={bm.link} style={{ fontWeight: 700, fontSize: '1.02rem', color: 'var(--color-primary)' }}>
                      {bm.title}
                    </Link>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>{bm.subtitle}</div>
                </div>
                <button onClick={() => toggleBookmark(bm)} className="btn btn-outline btn-sm" aria-label="Remove Bookmark">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}

        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
          <StickyNote size={18} style={{ display: 'inline', marginRight: '0.4rem' }} /> Personal Verse Notes ({noteEntries.length})
        </h2>

        {noteEntries.length === 0 ? (
          <div className="card" style={{ color: 'var(--color-text-muted)' }}>
            No personal reflection notes yet. Click the note icon on any Quran verse to add your study notes.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {noteEntries.map(([verseKey, text]) => {
              const [sNum, aNum] = verseKey.split(':');
              return (
                <div key={verseKey} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <Link to={`/quran/surah/${sNum}#ayah-${aNum}`} className="badge" style={{ marginBottom: '0.4rem' }}>
                      Verse {verseKey}
                    </Link>
                    <p style={{ fontSize: '0.95rem' }}>{text}</p>
                  </div>
                  <button onClick={() => saveNote(verseKey, '')} className="btn btn-outline btn-sm" aria-label="Delete Note">
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
