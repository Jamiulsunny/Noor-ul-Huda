import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Volume2, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { RECITERS } from '../../constants/config';

export default function AudioPlayerBar() {
  const {
    state,
    updateSettings,
    audioState,
    setAudioState,
    audioRef,
    togglePlayPause,
    stopAudio,
    skipAyah
  } = useApp();

  if (!audioState.currentAyah) return null;

  const { isPlaying, currentAyah, repeatMode, playbackRate, progress, duration, error } = audioState;

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
    setAudioState((p) => ({ ...p, progress: val }));
  };

  const cycleRepeat = () => {
    const modes = ['none', 'ayah', 'surah'];
    const next = modes[(modes.indexOf(repeatMode) + 1) % modes.length];
    setAudioState((p) => ({ ...p, repeatMode: next }));
  };

  const cycleSpeed = () => {
    const rates = [0.75, 1, 1.25, 1.5];
    const next = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    if (audioRef.current) audioRef.current.playbackRate = next;
    setAudioState((p) => ({ ...p, playbackRate: next }));
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        backgroundColor: 'var(--color-surface)',
        borderTop: '2px solid var(--color-primary)',
        boxShadow: 'var(--shadow-lg)',
        padding: '0.65rem 1rem'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.85rem'
        }}
      >
        {/* Info */}
        <div style={{ minWidth: '180px' }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-primary)' }}>
            Surah {currentAyah.surahName} • Ayah {currentAyah.numberInSurah}
          </div>
          {error ? (
            <div style={{ fontSize: '0.75rem', color: 'var(--color-danger)' }}>{error}</div>
          ) : (
            <select
              aria-label="Select Reciter"
              value={state.reciter}
              onChange={(e) => updateSettings({ reciter: e.target.value })}
              style={{ padding: '0.2rem 0.45rem', fontSize: '0.78rem', marginTop: '0.2rem' }}
            >
              {RECITERS.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          )}
        </div>

        {/* Transport Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <button onClick={() => skipAyah(-1)} className="btn btn-outline btn-sm" aria-label="Previous Ayah">
            <SkipBack size={16} />
          </button>

          <button
            onClick={togglePlayPause}
            className="btn btn-primary"
            style={{ width: '42px', height: '42px', borderRadius: '50%', padding: 0 }}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <button onClick={() => skipAyah(1)} className="btn btn-outline btn-sm" aria-label="Next Ayah">
            <SkipForward size={16} />
          </button>

          <button
            onClick={cycleRepeat}
            className="btn btn-outline btn-sm"
            style={{
              borderColor: repeatMode !== 'none' ? 'var(--color-primary)' : undefined,
              color: repeatMode !== 'none' ? 'var(--color-primary)' : undefined
            }}
            title="Repeat Mode"
          >
            <Repeat size={15} />
            <span style={{ fontSize: '0.72rem', textTransform: 'uppercase' }}>{repeatMode}</span>
          </button>

          <button onClick={cycleSpeed} className="btn btn-outline btn-sm" title="Playback Speed">
            {playbackRate}x
          </button>
        </div>

        {/* Progress & Close */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: '1 1 220px', maxWidth: '340px' }}>
          <Volume2 size={16} color="var(--color-text-muted)" />
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={progress}
            onChange={handleSeek}
            aria-label="Audio Progress"
            style={{ flex: 1, padding: 0, border: 'none' }}
          />
          <button onClick={stopAudio} className="btn btn-outline btn-sm" aria-label="Close Player">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
