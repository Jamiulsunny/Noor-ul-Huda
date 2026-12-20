import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Bookmark, CheckCircle2, Sparkles, User, Award } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { SURAHS_META } from '../../data/surahsMeta';

export default function DashboardPage() {
  const { state, updateSettings, toggleMemorizedSurah, showToast } = useApp();
  const [nameInput, setNameInput] = useState(state.user?.name || '');
  const [emailInput, setEmailInput] = useState(state.user?.email || '');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    updateSettings({ user: { name: nameInput.trim(), email: emailInput.trim() } });
    showToast('Profile saved locally');
  };

  const progressPct = Math.min(100, Math.round((state.readAyahs.length / 6236) * 1000) / 10);

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Personal Spiritual Dashboard
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Track your Quran reading progress, Hifz memorization, daily Dhikr, and personal study notes.
        </p>

        {/* Top Summary Cards */}
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          <div className="card">
            <BookOpen size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Ayahs Read</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>{state.readAyahs.length} / 6,236</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)' }}>{progressPct}% Complete</div>
          </div>

          <div className="card">
            <Award size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Memorized Surahs</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>{state.memorizedSurahs.length} / 114</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Hifz Tracker</div>
          </div>

          <div className="card">
            <Sparkles size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Today's Tasbih</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>{state.tasbihStats.todayCount}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>All-time: {state.tasbihStats.totalAllTime}</div>
          </div>

          <div className="card">
            <Bookmark size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Saved Bookmarks</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>{state.bookmarks.length}</div>
            <Link to="/bookmarks" style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600 }}>Manage →</Link>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: '2rem' }}>
          {/* Account & Goal Settings */}
          <div className="card">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>
              <User size={18} style={{ display: 'inline', marginRight: '0.4rem' }} /> Profile & Daily Reading Goal
            </h2>
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Your Name</label>
                <input type="text" value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Enter your name" style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Email (for future cloud sync)</label>
                <input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder="you@example.com" style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600 }}>Daily Quran Goal (Ayahs per day)</label>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={state.dailyGoalAyahs}
                  onChange={(e) => updateSettings({ dailyGoalAyahs: Number(e.target.value) })}
                  style={{ width: '100%' }}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">Save Preferences</button>
            </form>
          </div>

          {/* Quran Memorization Tracker (Juz Amma / All Surahs) */}
          <div className="card" style={{ maxHeight: '380px', overflowY: 'auto' }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>Quran Memorization (Hifz) Tracker</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>
              Click any Surah to mark it as memorized in your personal Hifz log:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.45rem' }}>
              {SURAHS_META.map((s) => {
                const mem = state.memorizedSurahs.includes(s.number);
                return (
                  <button
                    key={s.number}
                    onClick={() => toggleMemorizedSurah(s.number)}
                    style={{
                      padding: '0.45rem 0.6rem',
                      borderRadius: '8px',
                      border: '1px solid var(--color-border)',
                      backgroundColor: mem ? 'var(--color-primary-soft)' : 'var(--color-surface-alt)',
                      color: mem ? 'var(--color-primary)' : 'var(--color-text)',
                      fontSize: '0.8rem',
                      fontWeight: mem ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <span>{s.number}. {s.englishName}</span>
                    {mem && <CheckCircle2 size={14} />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
