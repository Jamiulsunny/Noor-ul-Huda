import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Sparkles,
  User,
  Award,
  Search,
  Save,
  ArrowRight,
  RotateCcw,
  Target,
  Camera,
  Trash2
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { SURAHS_META } from '../../data/surahsMeta';

export default function DashboardPage() {
  const { state, updateSettings, toggleMemorizedSurah, showToast } = useApp();
  const fileInputRef = useRef(null);

  const [nameInput, setNameInput] = useState(state.user?.name || '');
  const [emailInput, setEmailInput] = useState(state.user?.email || '');
  const [bioInput, setBioInput] = useState(state.user?.bio || '');
  const [goalInput, setGoalInput] = useState(String(state.dailyGoalAyahs || 15));
  const [surahSearch, setSurahSearch] = useState('');

  useEffect(() => {
    setNameInput(state.user?.name || '');
    setEmailInput(state.user?.email || '');
    setBioInput(state.user?.bio || '');
    setGoalInput(String(state.dailyGoalAyahs > 0 ? state.dailyGoalAyahs : 15));
  }, [state.user, state.dailyGoalAyahs]);

  // প্রোফাইল ছবি সিলেক্ট ও সেভ করার ফাংশন
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, etc.)');
      return;
    }

    // localStorage-এর জায়গা বাঁচাতে ২ মেগাবাইটের মধ্যে রাখা ভালো
    if (file.size > 2 * 1024 * 1024) {
      showToast('Image is too large! Please choose an image under 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64Image = reader.result;
      updateSettings({
        user: {
          name: state.user?.name || nameInput.trim() || 'Guest Reader',
          email: state.user?.email || emailInput.trim(),
          bio: state.user?.bio || bioInput.trim(),
          avatar: base64Image
        }
      });
      showToast('Profile picture updated!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // প্রোফাইল ছবি মুছে ফেলার ফাংশন
  const handleRemoveAvatar = () => {
    updateSettings({
      user: {
        name: state.user?.name || nameInput.trim() || 'Guest Reader',
        email: state.user?.email || emailInput.trim(),
        bio: state.user?.bio || bioInput.trim(),
        avatar: null
      }
    });
    showToast('Profile picture removed');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    if (!trimmedName) {
      showToast('Please enter your name');
      return;
    }

    const parsedGoal = parseInt(goalInput, 10);
    const validGoal = !isNaN(parsedGoal) && parsedGoal >= 1 ? Math.min(300, parsedGoal) : 15;

    updateSettings({
      user: {
        ...state.user,
        name: trimmedName,
        email: emailInput.trim(),
        bio: bioInput.trim()
      },
      dailyGoalAyahs: validGoal
    });
    setGoalInput(String(validGoal));
    showToast('Profile & daily goal saved successfully!');
  };

  const handleResetGoal = () => {
    setGoalInput('15');
  };

  const totalAyahs = 6236;
  const readCount = state.readAyahs.length;
  const progressPct = Math.min(100, Math.round((readCount / totalAyahs) * 1000) / 10);
  const dailyGoal = state.dailyGoalAyahs > 0 ? state.dailyGoalAyahs : 15;
  const goalPct = Math.min(100, Math.round((readCount / dailyGoal) * 100));

  const displayName = state.user?.name || 'Guest Reader';
  const avatarUrl = state.user?.avatar || null;
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  const filteredSurahs = SURAHS_META.filter(
    (s) =>
      s.englishName.toLowerCase().includes(surahSearch.toLowerCase()) ||
      s.banglaName.includes(surahSearch) ||
      String(s.number) === surahSearch.trim()
  );

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Professional Profile Banner */}
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
            color: '#FFFFFF',
            border: '1px solid #D4AF37',
            marginBottom: '1.5rem',
            padding: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              style={{ display: 'none' }}
            />

            {/* Clickable Avatar with Camera Icon */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Click to upload profile picture"
                aria-label="Upload profile picture"
                style={{
                  width: '76px',
                  height: '76px',
                  borderRadius: '50%',
                  backgroundColor: '#D4AF37',
                  color: '#064E3B',
                  fontWeight: 800,
                  fontSize: '1.65rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '3px solid #FDE68A',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.28)',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  initials || 'U'
                )}
              </button>

              {/* Small Camera Badge */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Change photo"
                aria-label="Change photo"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  color: '#064E3B',
                  border: '2px solid #064E3B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <Camera size={13} />
              </button>
            </div>

            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.15rem' }}>
                {displayName}
              </h1>
              <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                {state.user?.email || 'No email added yet'} • {state.location.name}
              </div>
              {state.user?.bio && (
                <div style={{ fontSize: '0.84rem', color: '#FDE68A', marginTop: '0.25rem' }}>
                  {state.user.bio}
                </div>
              )}

              {/* Remove / Change Photo Text Links */}
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.4rem', fontSize: '0.78rem' }}>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{ color: '#FDE68A', textDecoration: 'underline', fontWeight: 600 }}
                >
                  {avatarUrl ? 'Change photo' : 'Upload photo'}
                </button>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    style={{ color: '#FCA5A5', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontWeight: 600 }}
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          <Link
            to={`/quran/surah/${state.lastRead.surah}#ayah-${state.lastRead.ayah}`}
            className="btn btn-accent btn-sm"
            style={{ padding: '0.65rem 1.25rem' }}
          >
            <span>Resume: {state.lastRead.surahName} ({state.lastRead.surah}:{state.lastRead.ayah})</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Top Summary Cards */}
        <div className="grid-4" style={{ marginBottom: '1.75rem' }}>
          <div className="card">
            <BookOpen size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Ayahs Read</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>
              {readCount} / {totalAyahs.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600 }}>
              {progressPct}% of Holy Quran
            </div>
          </div>

          <div className="card">
            <Target size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Daily Goal</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>
              {readCount} / {dailyGoal}
            </div>
            <div
              style={{
                height: '6px',
                backgroundColor: 'var(--color-surface-alt)',
                borderRadius: '999px',
                overflow: 'hidden',
                marginTop: '0.45rem'
              }}
            >
              <div
                style={{
                  width: `${goalPct}%`,
                  height: '100%',
                  backgroundColor: 'var(--color-primary)',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
          </div>

          <div className="card">
            <Award size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Memorized Surahs</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>
              {state.memorizedSurahs.length} / 114
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Hifz Tracker</div>
          </div>

          <div className="card">
            <Sparkles size={22} color="var(--color-primary)" style={{ marginBottom: '0.4rem' }} />
            <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Today's Tasbih</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>{state.tasbihStats.todayCount}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              All-time: {state.tasbihStats.totalAllTime} • Bookmarks: {state.bookmarks.length}
            </div>
          </div>
        </div>

        {/* Profile Form & Hifz Tracker */}
        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Profile & Daily Reading Goal */}
          <div className="card">
            <h2 style={{ fontSize: '1.18rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={19} color="var(--color-primary)" /> Profile & Daily Reading Goal
            </h2>

            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter your full name"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Short Bio / Spiritual Intention (Optional)
                </label>
                <input
                  type="text"
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  placeholder="e.g., Reading Quran daily with translation"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                    Daily Quran Goal (Ayahs per day)
                  </label>
                  <button
                    type="button"
                    onClick={handleResetGoal}
                    style={{ fontSize: '0.78rem', color: 'var(--color-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    <RotateCcw size={12} /> Default (15)
                  </button>
                </div>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  placeholder="e.g., 15"
                  style={{ width: '100%' }}
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                  Choose between 1 and 300 Ayahs per day.
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.35rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  <Save size={16} /> Save Profile & Goal
                </button>
                <Link to="/bookmarks" className="btn btn-outline">
                  <Bookmark size={16} /> Bookmarks ({state.bookmarks.length})
                </Link>
              </div>
            </form>
          </div>

          {/* Quran Memorization (Hifz) Tracker */}
          <div className="card">
            <h2 style={{ fontSize: '1.18rem', marginBottom: '0.35rem' }}>
              Quran Memorization (Hifz) Tracker
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>
              Search and click any Surah to mark it as memorized in your personal log.
            </p>

            <div style={{ position: 'relative', marginBottom: '0.85rem' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '0.8rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }}
              />
              <input
                type="text"
                value={surahSearch}
                onChange={(e) => setSurahSearch(e.target.value)}
                placeholder="Search Surah by name or number..."
                style={{ width: '100%', paddingLeft: '2.25rem' }}
              />
            </div>

            <div
              style={{
                maxHeight: '340px',
                overflowY: 'auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))',
                gap: '0.45rem',
                paddingRight: '0.25rem'
              }}
            >
              {filteredSurahs.map((s) => {
                const mem = state.memorizedSurahs.includes(s.number);
                return (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => toggleMemorizedSurah(s.number)}
                    style={{
                      padding: '0.5rem 0.65rem',
                      borderRadius: '8px',
                      border: mem ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                      backgroundColor: mem ? 'var(--color-primary-soft)' : 'var(--color-surface-alt)',
                      color: mem ? 'var(--color-primary)' : 'var(--color-text)',
                      fontSize: '0.8rem',
                      fontWeight: mem ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>
                      {s.number}. {s.englishName}
                    </span>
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