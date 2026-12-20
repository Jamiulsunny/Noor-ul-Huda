import React, { useState, useEffect } from 'react';
import { Calendar as CalIcon, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { getMonthlyCalendar } from '../../services/prayer/prayerService';
import { useApp } from '../../contexts/AppContext';

const IMPORTANT_ISLAMIC_EVENTS = [
  { hijriMonth: 1, day: 1, titleEn: 'Islamic New Year (1 Muharram)', titleBn: 'হিজরি নববর্ষ' },
  { hijriMonth: 1, day: 10, titleEn: 'Day of Ashura (10 Muharram)', titleBn: 'পবিত্র আশুরা' },
  { hijriMonth: 9, day: 1, titleEn: 'First Day of Ramadan', titleBn: 'পবিত্র রমজান শুরু' },
  { hijriMonth: 9, day: 27, titleEn: 'Night of 27th Ramadan (Odd Nights of Last 10 Days for Laylatul Qadr)', titleBn: 'শবে কদর অন্বেষণ (শেষ দশকের বিজোড় রাত)' },
  { hijriMonth: 10, day: 1, titleEn: 'Eid-ul-Fitr (1 Shawwal)', titleBn: 'পবিত্র ঈদুল ফিতর' },
  { hijriMonth: 12, day: 9, titleEn: 'Day of Arafah (9 Dhul Hijjah)', titleBn: 'আরাফাহ দিবস' },
  { hijriMonth: 12, day: 10, titleEn: 'Eid-ul-Adha (10 Dhul Hijjah)', titleBn: 'পবিত্র ঈদুল আযহা' }
];

export default function CalendarPage() {
  const { state, updateSettings } = useApp();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getMonthlyCalendar(year, month, state.location.lat, state.location.lng, state.prayerMethod, state.hijriAdjustment)
      .then((res) => {
        if (active) {
          setDays(res);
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
  }, [year, month, state.location, state.prayerMethod, state.hijriAdjustment]);

  const changeMonth = (delta) => {
    let m = month + delta;
    let y = year;
    if (m < 1) { m = 12; y -= 1; }
    if (m > 12) { m = 1; y += 1; }
    setMonth(m);
    setYear(y);
  };

  const monthName = new Date(year, month - 1, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>Islamic Hijri Calendar (হিজরি ক্যালেন্ডার)</h1>
            
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Moon Sighting Offset:</label>
            <select
              value={state.hijriAdjustment}
              onChange={(e) => updateSettings({ hijriAdjustment: Number(e.target.value) })}
            >
              <option value={-1}>-1 Day (Bangladesh / South Asia Local)</option>
              <option value={0}>0 Days (Standard Umm al-Qura)</option>
              <option value={1}>+1 Day</option>
            </select>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', backgroundColor: 'var(--color-accent-soft)', fontSize: '0.88rem' }}>
          <Info size={18} color="#9A7B1C" style={{ flexShrink: 0 }} />
          <span>
            Hijri dates depend on verified local moon sighting (Hilal) by Islamic authorities such as the National Moon Sighting Committee of Bangladesh. Use the offset selector above to match local announcements.
          </span>
        </div>

        {/* Month Navigation */}
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <button onClick={() => changeMonth(-1)} className="btn btn-outline btn-sm"><ChevronLeft size={16} /> Prev</button>
          <h2 style={{ fontSize: '1.25rem' }}>
            <CalIcon size={18} style={{ display: 'inline', marginRight: '0.45rem', color: 'var(--color-primary)' }} />
            {monthName}
          </h2>
          <button onClick={() => changeMonth(1)} className="btn btn-outline btn-sm">Next <ChevronRight size={16} /></button>
        </div>

        {loading && <div className="card" style={{ padding: '3rem', textAlign: 'center' }}><div className="spinner" /></div>}
        {error && <div className="card" style={{ color: 'var(--color-danger)' }}>{error}</div>}

        {!loading && !error && (
          <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'var(--color-surface)', borderRadius: '12px', overflow: 'hidden' }}>
              <thead>
                <tr style={{ backgroundColor: '#064E3B', color: '#FFFFFF', textAlign: 'left', fontSize: '0.86rem' }}>
                  <th style={{ padding: '0.75rem' }}>Gregorian Date</th>
                  <th style={{ padding: '0.75rem' }}>Hijri Date</th>
                  <th style={{ padding: '0.75rem' }}>Sehri Ends (Fajr)</th>
                  <th style={{ padding: '0.75rem' }}>Iftar (Maghrib)</th>
                </tr>
              </thead>
              <tbody>
                {days.map((d, idx) => {
                  const isToday = d.date.gregorian.day === String(now.getDate()).padStart(2, '0') &&
                                  Number(d.date.gregorian.month.number) === now.getMonth() + 1 &&
                                  Number(d.date.gregorian.year) === now.getFullYear();
                  return (
                    <tr
                      key={idx}
                      style={{
                        borderBottom: '1px solid var(--color-border)',
                        backgroundColor: isToday ? 'var(--color-primary-soft)' : undefined,
                        fontWeight: isToday ? 700 : 400,
                        fontSize: '0.9rem'
                      }}
                    >
                      <td style={{ padding: '0.68rem 0.75rem' }}>
                        {d.date.readable} ({d.date.gregorian.weekday.en.slice(0, 3)}) {isToday && <span className="badge">Today</span>}
                      </td>
                      <td style={{ padding: '0.68rem 0.75rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                        {d.date.hijri.day} {d.date.hijri.month.en} {d.date.hijri.year} AH
                      </td>
                      <td style={{ padding: '0.68rem 0.75rem' }}>{d.timings.Fajr.split(' ')[0]}</td>
                      <td style={{ padding: '0.68rem 0.75rem' }}>{d.timings.Maghrib.split(' ')[0]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Important Islamic Dates */}
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem' }}>Key Islamic Dates & Occasions</h2>
        <div className="grid-3">
          {IMPORTANT_ISLAMIC_EVENTS.map((ev, i) => (
            <div key={i} className="card">
              <span className="badge badge-gold" style={{ marginBottom: '0.45rem' }}>Hijri Month {ev.hijriMonth} • Day {ev.day}</span>
              <h3 style={{ fontSize: '1rem' }}>{ev.titleEn}</h3>
              <div className="bangla-text" style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{ev.titleBn}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
