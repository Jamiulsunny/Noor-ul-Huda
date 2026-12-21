import React, { useState } from 'react';
import { RotateCcw, Undo2, Plus, Volume2, VolumeX } from 'lucide-react';
import { TASBIH_PRESETS } from '../../data/islamicContent';
import { useApp } from '../../contexts/AppContext';

export default function TasbihPage() {
  const { state, recordTasbihIncrement, showToast } = useApp();

  const [presets, setPresets] = useState(TASBIH_PRESETS);
  const [selectedId, setSelectedId] = useState(TASBIH_PRESETS[0].id);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [customText, setCustomText] = useState('');

  const activeDhikr = presets.find((p) => p.id === selectedId) || presets[0];

  const playClickTone = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = count + 1 === target ? 880 : 520;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // audio context blocked
    }
  };

  const handleIncrement = () => {
    const next = count + 1;
    setCount(next);
    recordTasbihIncrement(activeDhikr.transliteration, 1);
    playClickTone();
    if (navigator.vibrate) {
      navigator.vibrate(next === target ? [60, 40, 60] : 20);
    }
    if (next === target) {
      showToast(`Target of ${target} reached! MashaAllah.`);
    }
  };

  const handleUndo = () => {
    if (count > 0) {
      setCount((c) => c - 1);
      recordTasbihIncrement(activeDhikr.transliteration, -1);
    }
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customText.trim()) return;
    const id = `custom-${Date.now()}`;
    const newItem = {
      id,
      arabic: customText.trim(),
      transliteration: customText.trim(),
      bangla: 'কাস্টম যিকির',
      defaultTarget: 100
    };
    setPresets([...presets, newItem]);
    setSelectedId(id);
    setCount(0);
    setCustomText('');
    showToast('Custom Dhikr added');
  };

  const pct = Math.min(100, Math.round((count / target) * 100));

  return (
    <div
      className="page-wrapper"
      style={{
        /* লাল ক্রস করা পুরো পেজের ব্যাকগ্রাউন্ডে নতুন কুরআনের ছবি */
        backgroundImage: `linear-gradient(135deg, rgba(236, 253, 245, 0.55), rgba(250, 250, 247, 0.65)), url('/quran-tasbih-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
        minHeight: 'calc(100vh - 68px)'
      }}
    >
      <div className="container" style={{ maxWidth: '720px' }}>
        <h1
          style={{
            fontSize: '1.9rem',
            fontWeight: 800,
            textAlign: 'center',
            marginBottom: '0.35rem',
            color: '#064E3B'
          }}
        >
          Digital Tasbih Counter (ডিজিটাল তাসবীহ)
        </h1>
        <p
          style={{
            textAlign: 'center',
            color: '#374151',
            fontSize: '0.95rem',
            marginBottom: '1.4rem'
          }}
        >
          শান্ত মনে যিকির করুন • আপনার দৈনিক তাসবীহ স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়
        </p>

        {/* Dhikr Selector Card (Glassmorphism) */}
        <div
          className="card"
          style={{
            marginBottom: '1.25rem',
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(6, 78, 59, 0.16)'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.85rem' }}>
            {presets.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedId(p.id);
                  setTarget(p.defaultTarget);
                  setCount(0);
                }}
                className={`btn btn-sm ${selectedId === p.id ? 'btn-primary' : 'btn-outline'}`}
              >
                {p.transliteration}
              </button>
            ))}
          </div>

          <form onSubmit={handleAddCustom} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Add custom Dhikr phrase..."
              style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.95)' }}
            />
            <button type="submit" className="btn btn-outline btn-sm">
              <Plus size={15} /> Add
            </button>
          </form>
        </div>

        {/* Main Counter Card (সবুজ টিক দেওয়া জায়গা — আগের হাত ও তাসবীহর ছবি) */}
        <div
          className="card"
          style={{
            textAlign: 'center',
            padding: '2.75rem 1.5rem',
            marginBottom: '1.25rem',
            position: 'relative',
            overflow: 'hidden',
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.68), rgba(255, 255, 255, 0.78)), url('/tasbih-bg.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            border: '2px solid rgba(212, 175, 55, 0.55)',
            boxShadow: '0 14px 36px rgba(6, 78, 59, 0.14)'
          }}
        >
          <div
            className="arabic-text"
            style={{
              textAlign: 'center',
              fontFamily: "'Amiri Quran', 'Amiri', 'Noto Naskh Arabic', serif",
              fontSize: 'clamp(2.1rem, 4.5vw, 2.8rem)',
              color: '#064E3B',
              marginBottom: '0.35rem',
              lineHeight: 1.8
            }}
          >
            {activeDhikr.arabic}
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#111827' }}>
            {activeDhikr.transliteration}
          </div>
          <div
            className="bangla-text"
            style={{ fontSize: '1rem', color: '#374151', marginBottom: '1.75rem', fontWeight: 500 }}
          >
            {activeDhikr.bangla}
          </div>

          {/* Interactive Tap Circle */}
          <button
            onClick={handleIncrement}
            aria-label="Increment Tasbih Count"
            style={{
              width: '195px',
              height: '195px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
              color: '#FFFFFF',
              border: '6px solid #D4AF37',
              boxShadow: '0 12px 30px rgba(6, 78, 59, 0.35)',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.75rem',
              userSelect: 'none',
              transition: 'transform 0.1s ease'
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.95)')}
            onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <span style={{ fontSize: '3.4rem', fontWeight: 800, lineHeight: 1 }}>{count}</span>
            <span style={{ fontSize: '0.88rem', color: '#FDE68A', marginTop: '0.4rem', fontWeight: 600 }}>
              Target: {target} ({pct}%)
            </span>
          </button>

          {/* Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem' }}>
            <button onClick={handleUndo} className="btn btn-outline btn-sm" style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}>
              <Undo2 size={15} /> Undo
            </button>
            <button onClick={() => setCount(0)} className="btn btn-outline btn-sm" style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}>
              <RotateCcw size={15} /> Reset
            </button>
            <button onClick={() => setSoundEnabled(!soundEnabled)} className="btn btn-outline btn-sm" style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}>
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>
            <select
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              aria-label="Select Target"
              style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}
            >
              <option value={33}>Target: 33</option>
              <option value={34}>Target: 34</option>
              <option value={100}>Target: 100</option>
              <option value={500}>Target: 500</option>
              <option value={1000}>Target: 1000</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid-2">
          <div
            className="card"
            style={{
              textAlign: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(6, 78, 59, 0.16)'
            }}
          >
            <div style={{ fontSize: '0.88rem', color: '#4B5563', fontWeight: 500 }}>Today's Total Dhikr</div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: '#064E3B' }}>
              {state.tasbihStats.todayCount}
            </div>
          </div>
          <div
            className="card"
            style={{
              textAlign: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(6, 78, 59, 0.16)'
            }}
          >
            <div style={{ fontSize: '0.88rem', color: '#4B5563', fontWeight: 500 }}>All-Time Recorded Dhikr</div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: '#064E3B' }}>
              {state.tasbihStats.totalAllTime}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}