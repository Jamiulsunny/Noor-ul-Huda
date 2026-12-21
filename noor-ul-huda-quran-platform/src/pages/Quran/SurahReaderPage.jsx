import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Play, Bookmark, Copy, Share2, BookOpenText, StickyNote,
  Settings, ChevronLeft, ChevronRight, CheckCircle, Pencil, RotateCcw
} from 'lucide-react';
import { SURAHS_META } from '../../data/surahsMeta';
import { getSurahDetail, getAyahTafsir } from '../../services/quran/quranService';
import { BANGLA_TRANSLATIONS, ENGLISH_TRANSLATIONS, RECITERS } from '../../constants/config';
import { useApp } from '../../contexts/AppContext';

export default function SurahReaderPage() {
  const { surahId } = useParams();
  const navigate = useNavigate();
  const surahNum = Math.min(114, Math.max(1, Number(surahId) || 1));
  const meta = SURAHS_META.find((s) => s.number === surahNum);

  const {
    state,
    updateSettings,
    toggleBookmark,
    isBookmarked,
    saveNote,
    saveAyahEdit,
    resetAyahEdit,
    markAyahRead,
    playAyah,
    audioState,
    showToast
  } = useApp();

  const [surahData, setSurahData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  // Tafsir Modal State
  const [tafsirModal, setTafsirModal] = useState(null);
  const [tafsirLoading, setTafsirLoading] = useState(false);
  const [tafsirEdition, setTafsirEdition] = useState(166); // 166 = Bangla Tafsir Abu Bakr Zakaria, 169 = English Ibn Kathir

  // Personal Note Modal State
  const [noteModal, setNoteModal] = useState(null); // { verseKey, text }

  // Edit Ayah Modal State
  const [editModal, setEditModal] = useState(null); // { verseKey, arabic, bangla, english }

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getSurahDetail(surahNum, state.bnEdition, state.enEdition)
      .then((data) => {
        if (active) {
          setSurahData(data);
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
  }, [surahNum, state.bnEdition, state.enEdition]);

  const openTafsir = async (ayahNumber, editionId = tafsirEdition) => {
    setTafsirLoading(true);
    setTafsirModal({ surahNum, ayahNumber, text: '', resourceName: '' });
    try {
      const res = await getAyahTafsir(surahNum, ayahNumber, editionId);
      setTafsirModal({ surahNum, ayahNumber, ...res });
    } catch (err) {
      setTafsirModal({
        surahNum,
        ayahNumber,
        error: 'Authentic Tafsir text could not be fetched from Quran Foundation API at this moment.'
      });
    } finally {
      setTafsirLoading(false);
    }
  };

  const handleCopyAyah = (arabic, bangla, english, numberInSurah) => {
    const text = `${arabic}\n\n${bangla}\n\n${english}\n— Surah ${meta.englishName} (${surahNum}:${numberInSurah})`;
    navigator.clipboard?.writeText(text);
    showToast('Ayah copied to clipboard');
  };

  const handleShareAyah = (arabic, bangla, english, numberInSurah) => {
    const shareText = `${arabic}\n${english} — Quran ${surahNum}:${numberInSurah}`;
    if (navigator.share) {
      navigator.share({ title: `Surah ${meta.englishName} ${surahNum}:${numberInSurah}`, text: shareText }).catch(() => {});
    } else {
      handleCopyAyah(arabic, bangla, english, numberInSurah);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '960px' }}>
        {/* Top Surah Navigation & Settings Bar */}
        <div
          className="card"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link to="/quran" className="btn btn-outline btn-sm">← Surahs</Link>
            <select
              aria-label="Jump to Surah"
              value={surahNum}
              onChange={(e) => navigate(`/quran/surah/${e.target.value}`)}
            >
              {SURAHS_META.map((s) => (
                <option key={s.number} value={s.number}>
                  {s.number}. {s.englishName} ({s.banglaName})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {surahData && (
              <button
                onClick={() =>
                  playAyah(
                    {
                      globalNumber: surahData.ayahs[0].number,
                      surahNumber: surahNum,
                      numberInSurah: 1,
                      surahName: meta.englishName
                    },
                    surahData.ayahs
                  )
                }
                className="btn btn-primary btn-sm"
              >
                <Play size={15} /> Play Surah
              </button>
            )}
            <button onClick={() => setShowSettings(!showSettings)} className="btn btn-outline btn-sm">
              <Settings size={15} /> Reading Settings
            </button>
          </div>
        </div>

        {/* Collapsible Reading Settings Panel */}
        {showSettings && (
          <div className="card" style={{ marginBottom: '1.25rem', backgroundColor: 'var(--color-surface-alt)' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.9rem' }}>Quran Reading & Typography Preferences</h3>
            <div className="grid-3" style={{ gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Arabic Font Size ({state.arabicSize.toFixed(2)}rem)
                </label>
                <input
                  type="range"
                  min={1.4}
                  max={2.8}
                  step={0.1}
                  value={state.arabicSize}
                  onChange={(e) => updateSettings({ arabicSize: Number(e.target.value) })}
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Bangla Translation Edition
                </label>
                <select
                  value={state.bnEdition}
                  onChange={(e) => updateSettings({ bnEdition: e.target.value })}
                  style={{ width: '100%' }}
                >
                  {BANGLA_TRANSLATIONS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  English Translation Edition
                </label>
                <select
                  value={state.enEdition}
                  onChange={(e) => updateSettings({ enEdition: e.target.value })}
                  style={{ width: '100%' }}
                >
                  {ENGLISH_TRANSLATIONS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Reciter (Qari)
                </label>
                <select
                  value={state.reciter}
                  onChange={(e) => updateSettings({ reciter: e.target.value })}
                  style={{ width: '100%' }}
                >
                  {RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', justifyContent: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
                  <input
                    type="checkbox"
                    checked={state.showBangla}
                    onChange={(e) => updateSettings({ showBangla: e.target.checked })}
                  />
                  Show Bangla Translation
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
                  <input
                    type="checkbox"
                    checked={state.showEnglish}
                    onChange={(e) => updateSettings({ showEnglish: e.target.checked })}
                  />
                  Show English Translation
                </label>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={state.mushafMode}
                    onChange={(e) => updateSettings({ mushafMode: e.target.checked })}
                  />
                  Mushaf Reading Mode (Arabic Only Flow)
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Surah Header Banner */}
        <div
          className="islamic-pattern"
          style={{
            background: 'linear-gradient(135deg, #064E3B, #047857)',
            color: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem 1.5rem',
            textAlign: 'center',
            marginBottom: '1.5rem',
            border: '1px solid #D4AF37'
          }}
        >
          <div className="arabic-text" style={{ textAlign: 'center', fontSize: '2.2rem', color: '#FDE68A' }}>
            {meta.name}
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800 }}>
            Surah {meta.englishName} ({meta.banglaName})
          </h1>
          <p style={{ fontSize: '0.92rem', opacity: 0.9, marginTop: '0.25rem' }}>
            {meta.meaningEn} • {meta.type} • {meta.verses} Verses • Juz {meta.juz.join(', ')}
          </p>
          {surahNum !== 1 && surahNum !== 9 && (
            <div className="arabic-text" style={{ textAlign: 'center', fontSize: '1.85rem', marginTop: '1.1rem', color: '#FFFFFF' }}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
          )}
        </div>

        {/* Loading / Error / Ayahs */}
        {loading && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div className="spinner" />
            <p style={{ marginTop: '1rem', color: 'var(--color-text-muted)' }}>Loading verified Uthmani script & translations...</p>
          </div>
        )}

        {error && (
          <div className="card" style={{ textAlign: 'center', padding: '2rem', borderColor: 'var(--color-danger)' }}>
            <p style={{ color: 'var(--color-danger)', fontWeight: 600 }}>{error}</p>
            <button onClick={() => window.location.reload()} className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && surahData && (
          state.mushafMode ? (
            /* Mushaf Continuous Arabic Flow */
            <div className="card" style={{ padding: '2rem' }}>
              <p className="arabic-text" style={{ fontSize: 'var(--arabic-size)', lineHeight: 2.6, textAlign: 'justify' }}>
                {surahData.ayahs.map((ayah) => {
                  const verseKey = `${surahNum}:${ayah.numberInSurah}`;
                  const displayArabic = state.ayahEdits?.[verseKey]?.arabic ?? ayah.arabic;
                  return (
                    <span key={ayah.number} id={`ayah-${ayah.numberInSurah}`}>
                      {displayArabic}{' '}
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.95rem',
                          color: 'var(--color-primary)',
                          border: '1px solid var(--color-primary)',
                          borderRadius: '50%',
                          width: '30px',
                          height: '30px',
                          margin: '0 6px'
                        }}
                      >
                        {ayah.numberInSurah}
                      </span>{' '}
                    </span>
                  );
                })}
              </p>
            </div>
          ) : (
            /* Verse-by-Verse Study Cards */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {surahData.ayahs.map((ayah) => {
                const verseKey = `${surahNum}:${ayah.numberInSurah}`;
                const bookmarked = isBookmarked('ayah', verseKey);
                const isRead = state.readAyahs.includes(verseKey);
                const isCurrentAudio = audioState.currentAyah?.globalNumber === ayah.number && audioState.isPlaying;
                const existingNote = state.notes[verseKey];

                const customEdit = state.ayahEdits?.[verseKey];
                const displayArabic = customEdit?.arabic ?? ayah.arabic;
                const displayBangla = customEdit?.bangla ?? ayah.bangla;
                const displayEnglish = customEdit?.english ?? ayah.english;

                return (
                  <article
                    key={ayah.number}
                    id={`ayah-${ayah.numberInSurah}`}
                    className="card"
                    style={{
                      borderColor: isCurrentAudio ? 'var(--color-primary)' : undefined,
                      backgroundColor: isCurrentAudio ? 'var(--color-primary-soft)' : undefined
                    }}
                  >
                    {/* Ayah Top Action Bar */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        paddingBottom: '0.75rem',
                        marginBottom: '0.85rem',
                        borderBottom: '1px solid var(--color-border)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span className="badge">{verseKey}</span>
                        <span style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>
                          Juz {ayah.juz} • Page {ayah.page}
                        </span>
                        {ayah.sajda && <span className="badge badge-gold">Sajdah Tilawah</span>}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        <button
                          onClick={() =>
                            playAyah(
                              {
                                globalNumber: ayah.number,
                                surahNumber: surahNum,
                                numberInSurah: ayah.numberInSurah,
                                surahName: meta.englishName
                              },
                              surahData.ayahs
                            )
                          }
                          className="btn btn-outline btn-sm"
                          title="Play Ayah Recitation"
                        >
                          <Play size={14} />
                        </button>

                        <button
                          onClick={() => openTafsir(ayah.numberInSurah)}
                          className="btn btn-outline btn-sm"
                          title="Read Tafsir"
                        >
                          <BookOpenText size={14} /> Tafsir
                        </button>

                        <button
                          onClick={() =>
                            toggleBookmark({
                              type: 'ayah',
                              id: verseKey,
                              title: `Surah ${meta.englishName} (${verseKey})`,
                              subtitle: displayEnglish.slice(0, 90),
                              link: `/quran/surah/${surahNum}#ayah-${ayah.numberInSurah}`
                            })
                          }
                          className="btn btn-outline btn-sm"
                          style={{ color: bookmarked ? 'var(--color-primary)' : undefined }}
                          title="Bookmark Ayah"
                        >
                          <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
                        </button>

                        <button
                          onClick={() => setNoteModal({ verseKey, text: existingNote || '' })}
                          className="btn btn-outline btn-sm"
                          style={{ color: existingNote ? 'var(--color-accent)' : undefined }}
                          title="Add Personal Note"
                        >
                          <StickyNote size={14} />
                        </button>

                        <button
                          onClick={() =>
                            setEditModal({
                              verseKey,
                              arabic: displayArabic,
                              bangla: displayBangla,
                              english: displayEnglish
                            })
                          }
                          className="btn btn-outline btn-sm"
                          style={{ color: customEdit ? 'var(--color-primary)' : undefined }}
                          title="Edit Ayah / Translation"
                        >
                          <Pencil size={14} /> Edit
                        </button>

                        <button
                          onClick={() => {
                            markAyahRead(surahNum, ayah.numberInSurah, meta.englishName);
                            showToast(`Marked ${verseKey} as read`);
                          }}
                          className="btn btn-outline btn-sm"
                          style={{ color: isRead ? 'var(--color-success)' : undefined }}
                          title="Mark as Read"
                        >
                          <CheckCircle size={14} />
                        </button>

                        <button
                          onClick={() => handleCopyAyah(displayArabic, displayBangla, displayEnglish, ayah.numberInSurah)}
                          className="btn btn-outline btn-sm"
                          title="Copy Ayah"
                        >
                          <Copy size={14} />
                        </button>

                        <button
                          onClick={() => handleShareAyah(displayArabic, displayBangla, displayEnglish, ayah.numberInSurah)}
                          className="btn btn-outline btn-sm"
                          title="Share Ayah"
                        >
                          <Share2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Arabic Text */}
                    <p className="arabic-text" style={{ fontSize: 'var(--arabic-size)', marginBottom: '1rem' }}>
                      {displayArabic}
                    </p>

                    {/* Bangla Translation */}
                    {state.showBangla && displayBangla && (
                      <p className="bangla-text" style={{ fontSize: 'var(--bangla-size)', marginBottom: '0.65rem' }}>
                        {displayBangla}
                      </p>
                    )}

                    {/* English Translation */}
                    {state.showEnglish && displayEnglish && (
                      <p style={{ fontSize: 'var(--english-size)', color: 'var(--color-text-muted)' }}>
                        {displayEnglish}
                      </p>
                    )}

                    {customEdit && (
                      <div style={{ marginTop: '0.55rem' }}>
                        <span className="badge badge-gold">Edited Locally</span>
                      </div>
                    )}

                    {/* Saved Personal Note */}
                    {existingNote && (
                      <div
                        style={{
                          marginTop: '0.85rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: '8px',
                          backgroundColor: 'var(--color-accent-soft)',
                          fontSize: '0.86rem'
                        }}
                      >
                        <strong>My Reflection Note:</strong> {existingNote}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )
        )}

        {/* Next / Previous Surah Footer Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          {surahNum > 1 ? (
            <Link to={`/quran/surah/${surahNum - 1}`} className="btn btn-outline">
              <ChevronLeft size={16} /> Previous Surah
            </Link>
          ) : <div />}

          {surahNum < 114 && (
            <Link to={`/quran/surah/${surahNum + 1}`} className="btn btn-primary">
              Next Surah <ChevronRight size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* TAFSIR MODAL */}
      {tafsirModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setTafsirModal(null)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '720px', maxHeight: '82vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem' }}>
                  Tafsir — Surah {meta.englishName} ({tafsirModal.surahNum}:{tafsirModal.ayahNumber})
                </h3>
                {tafsirModal.resourceName && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                    Source: {tafsirModal.resourceName}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <select
                  value={tafsirEdition}
                  onChange={(e) => {
                    const id = Number(e.target.value);
                    setTafsirEdition(id);
                    openTafsir(tafsirModal.ayahNumber, id);
                  }}
                >
                  <option value={166}>Bangla — Tafsir Abu Bakr Zakaria</option>
                  <option value={164}>Bangla — Tafsir Ibn Kathir</option>
                  <option value={169}>English — Tafsir Ibn Kathir</option>
                </select>
                <button onClick={() => setTafsirModal(null)} className="btn btn-outline btn-sm">Close</button>
              </div>
            </div>

            {tafsirLoading ? (
              <div style={{ padding: '2rem', textAlign: 'center' }}><div className="spinner" /></div>
            ) : tafsirModal.error ? (
              <p style={{ color: 'var(--color-danger)' }}>{tafsirModal.error}</p>
            ) : (
              <div
                className="bangla-text"
                style={{ fontSize: '0.98rem', lineHeight: 1.8 }}
                dangerouslySetInnerHTML={{ __html: tafsirModal.text }}
              />
            )}
          </div>
        </div>
      )}

      {/* PERSONAL NOTE MODAL */}
      {noteModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setNoteModal(null)}
        >
          <div className="card" style={{ width: '100%', maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: '0.75rem' }}>Personal Reflection Note ({noteModal.verseKey})</h3>
            <textarea
              rows={4}
              value={noteModal.text}
              onChange={(e) => setNoteModal({ ...noteModal, text: e.target.value })}
              placeholder="Write your reflection or study note for this verse..."
              style={{ width: '100%', marginBottom: '0.85rem' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button onClick={() => setNoteModal(null)} className="btn btn-outline btn-sm">Cancel</button>
              <button
                onClick={() => {
                  saveNote(noteModal.verseKey, noteModal.text);
                  setNoteModal(null);
                }}
                className="btn btn-primary btn-sm"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT AYAH MODAL */}
      {editModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            backgroundColor: 'rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setEditModal(null)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '640px', maxHeight: '88vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: '0.35rem' }}>
              Edit Ayah ({editModal.verseKey})
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
              Changes are saved locally in your browser/device. Double-check Arabic text against a verified Mushaf before saving.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Arabic Text
                </label>
                <textarea
                  rows={3}
                  dir="rtl"
                  className="arabic-text"
                  value={editModal.arabic}
                  onChange={(e) => setEditModal({ ...editModal, arabic: e.target.value })}
                  style={{ width: '100%', fontSize: '1.35rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Bangla Translation
                </label>
                <textarea
                  rows={3}
                  className="bangla-text"
                  value={editModal.bangla}
                  onChange={(e) => setEditModal({ ...editModal, bangla: e.target.value })}
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  English Translation
                </label>
                <textarea
                  rows={3}
                  value={editModal.english}
                  onChange={(e) => setEditModal({ ...editModal, english: e.target.value })}
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginTop: '1.15rem' }}>
              {state.ayahEdits?.[editModal.verseKey] ? (
                <button
                  type="button"
                  onClick={() => {
                    resetAyahEdit(editModal.verseKey);
                    setEditModal(null);
                  }}
                  className="btn btn-outline btn-sm"
                  style={{ color: 'var(--color-danger)' }}
                >
                  <RotateCcw size={14} /> Reset to Original
                </button>
              ) : (
                <div />
              )}

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setEditModal(null)}
                  className="btn btn-outline btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveAyahEdit(editModal.verseKey, {
                      arabic: editModal.arabic,
                      bangla: editModal.bangla,
                      english: editModal.english
                    });
                    setEditModal(null);
                  }}
                  className="btn btn-primary btn-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}