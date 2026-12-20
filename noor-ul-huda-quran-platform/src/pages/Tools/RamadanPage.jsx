import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Moon, CheckSquare, Square } from 'lucide-react';
import { getPrayerTimesByCoords } from '../../services/prayer/prayerService';
import { useApp } from '../../contexts/AppContext';

export default function RamadanPage() {
  const { state } = useApp();
  const [timings, setTimings] = useState(null);
  const [fastedDays, setFastedDays] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('noor_ramadan_fasts') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    getPrayerTimesByCoords(state.location.lat, state.location.lng, state.prayerMethod, state.hijriAdjustment)
      .then((res) => setTimings(res.timings))
      .catch(() => {});
  }, [state.location, state.prayerMethod, state.hijriAdjustment]);

  const toggleDay = (day) => {
    const next = fastedDays.includes(day)
      ? fastedDays.filter((d) => d !== day)
      : [...fastedDays, day];
    setFastedDays(next);
    localStorage.setItem('noor_ramadan_fasts', JSON.stringify(next));
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '920px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Ramadan Companion (রমজান কম্প্যানিয়ন)
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Sehri & Iftar times for <strong>{state.location.name}</strong>, Ramadan Duas, 30-Juz Khatam plan, and fasting tracker.
        </p>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
            <span className="badge" style={{ marginBottom: '0.5rem' }}>Today's Sehri & Iftar ({state.location.name})</span>
            {timings ? (
              <div style={{ display: 'flex', justifyContent: 'space-around', padding: '0.75rem 0' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Sehri Ends (Fajr)</div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--color-primary)' }}>{timings.Fajr}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Iftar Time (Maghrib)</div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--color-primary)' }}>{timings.Maghrib}</div>
                </div>
              </div>
            ) : (
              <p>Loading timings...</p>
            )}
          </div>

          <div className="card" style={{ borderLeft: '4px solid var(--color-accent)' }}>
            <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Authentic Iftar Dua (Sunan Abi Dawud 2357)</span>
            <p className="arabic-text" style={{ fontSize: '1.45rem', marginBottom: '0.45rem' }}>
              ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ
            </p>
            <p className="bangla-text" style={{ fontSize: '0.9rem' }}>
              পিপাসা দূর হলো, শিরা-উপশিরা সিক্ত হলো এবং ইনশাআল্লাহ সওয়াব নির্ধারিত হয়ে গেল।
            </p>
          </div>
        </div>

        {/* 30-Day Fasting & Juz Khatam Tracker */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.2rem' }}>
              <Moon size={18} style={{ display: 'inline', marginRight: '0.4rem', color: 'var(--color-primary)' }} />
              30-Day Fasting & Daily Juz Khatam Tracker
            </h2>
            <span className="badge">{fastedDays.length} / 30 Days Completed</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: '0.6rem' }}>
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const checked = fastedDays.includes(day);
              return (
                <div
                  key={day}
                  style={{
                    padding: '0.65rem',
                    borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: checked ? 'var(--color-primary-soft)' : 'var(--color-surface-alt)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem'
                  }}
                >
                  <button
                    onClick={() => toggleDay(day)}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem' }}
                  >
                    <span>Day {day}</span>
                    {checked ? <CheckSquare size={16} color="var(--color-primary)" /> : <Square size={16} />}
                  </button>
                  <Link to={`/quran/juz/${day}`} style={{ fontSize: '0.78rem', color: 'var(--color-primary)' }}>
                    Read Juz {day} →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
