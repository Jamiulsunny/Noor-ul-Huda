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
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '720px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, textAlign: 'center', marginBottom: '0.35rem' }}>
          Digital Tasbih Counter (ডিজিটাল তাসবীহ)
        </h1>
      

        {/* Dhikr Selector */}
        <div className="card" style={{ marginBottom: '1.25rem' }}>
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
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-outline btn-sm"><Plus size={15} /> Add</button>
          </form>
        </div>

        {/* Main Counter Card */}
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem', marginBottom: '1.25rem' }}>
          <div className="arabic-text" style={{ textAlign: 'center', fontSize: '2.35rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
            {activeDhikr.arabic}
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>{activeDhikr.transliteration}</div>
          <div className="bangla-text" style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            {activeDhikr.bangla}
          </div>

          {/* Interactive Tap Circle */}
          <button
            onClick={handleIncrement}
            aria-label="Increment Tasbih Count"
            style={{
              width: '190px',
              height: '190px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #064E3B, #047857)',
              color: '#FFFFFF',
              border: '6px solid #D4AF37',
              boxShadow: 'var(--shadow-lg)',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              userSelect: 'none'
            }}
          >
            <span style={{ fontSize: '3.2rem', fontWeight: 800, lineHeight: 1 }}>{count}</span>
            <span style={{ fontSize: '0.85rem', opacity: 0.85, marginTop: '0.35rem' }}>Target: {target} ({pct}%)</span>
          </button>

          {/* Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem' }}>
            <button onClick={handleUndo} className="btn btn-outline btn-sm">
              <Undo2 size={15} /> Undo
            </button>
            <button onClick={() => setCount(0)} className="btn btn-outline btn-sm">
              <RotateCcw size={15} /> Reset
            </button>
            <button onClick={() => setSoundEnabled(!soundEnabled)} className="btn btn-outline btn-sm">
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>
            <select value={target} onChange={(e) => setTarget(Number(e.target.value))} aria-label="Select Target">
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
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Today's Total Dhikr</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary)' }}>
              {state.tasbihStats.todayCount}
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>All-Time Recorded Dhikr</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary)' }}>
              {state.tasbihStats.totalAllTime}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
