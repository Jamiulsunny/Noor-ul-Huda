import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Compass, Clock, Bell } from 'lucide-react';
import { BANGLADESH_CITIES, PRAYER_METHODS } from '../../constants/config';
import { getPrayerTimesByCoords, calculateQiblaBearing } from '../../services/prayer/prayerService';
import { useApp } from '../../contexts/AppContext';

export default function PrayerTimesPage() {
  const { state, updateSettings, showToast } = useApp();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getPrayerTimesByCoords(state.location.lat, state.location.lng, state.prayerMethod, state.hijriAdjustment)
      .then((res) => {
        if (active) {
          setData(res);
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
  }, [state.location, state.prayerMethod, state.hijriAdjustment]);

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        updateSettings({
          location: {
            name: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
            nameBn: 'বর্তমান অবস্থান',
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          }
        });
        showToast('Location updated via GPS');
      },
      () => showToast('Location permission denied. Please select a city manually.')
    );
  };

  const requestNotification = () => {
    if (!('Notification' in window)) {
      showToast('Browser notifications not supported');
      return;
    }
    Notification.requestPermission().then((perm) => {
      if (perm === 'granted') {
        new Notification('Noor-ul-Huda Prayer Reminder', {
          body: `Prayer alerts enabled for ${state.location.name}.`
        });
        showToast('Prayer notifications enabled');
      } else {
        showToast('Notification permission declined');
      }
    });
  };

  const qiblaAngle = calculateQiblaBearing(state.location.lat, state.location.lng).toFixed(1);

  const prayersList = data?.timings
    ? [
        { name: 'Fajr (ফজর)', time: data.timings.Fajr },
        { name: 'Sunrise (সূর্যোদয়)', time: data.timings.Sunrise },
        { name: 'Dhuhr (যোহর)', time: data.timings.Dhuhr },
        { name: 'Asr (আসর)', time: data.timings.Asr },
        { name: 'Maghrib (মাগরিব)', time: data.timings.Maghrib },
        { name: 'Isha (এশা)', time: data.timings.Isha }
      ]
    : [];

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '920px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>Daily Prayer Times & Qibla (নামাজের সময়সূচী)</h1>
          
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link to="/qibla" className="btn btn-primary btn-sm">
              <Compass size={16} /> Open Qibla Compass ({qiblaAngle}°)
            </Link>
            <button onClick={requestNotification} className="btn btn-outline btn-sm">
              <Bell size={16} /> Alerts
            </button>
          </div>
        </div>

        {/* Location & Calculation Controls */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div className="grid-2" style={{ alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Select City / District
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <select
                  value={state.location.name}
                  onChange={(e) => {
                    const found = BANGLADESH_CITIES.find((c) => c.name === e.target.value);
                    if (found) updateSettings({ location: found });
                  }}
                  style={{ flex: 1 }}
                >
                  {BANGLADESH_CITIES.map((c) => (
                    <option key={c.name} value={c.name}>{c.name} ({c.nameBn})</option>
                  ))}
                </select>
                <button onClick={handleUseGPS} className="btn btn-outline btn-sm" title="Detect GPS Location">
                  <MapPin size={16} /> GPS
                </button>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Calculation Method
              </label>
              <select
                value={state.prayerMethod}
                onChange={(e) => updateSettings({ prayerMethod: Number(e.target.value) })}
                style={{ width: '100%' }}
              >
                {PRAYER_METHODS.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading && <div className="card" style={{ padding: '3rem', textAlign: 'center' }}><div className="spinner" /></div>}
        {error && <div className="card" style={{ color: 'var(--color-danger)' }}>{error}</div>}

        {!loading && !error && data && (
          <>
            <div className="card" style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <strong>Gregorian:</strong> {data.date.readable}
              </div>
              <div style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                Hijri: {data.date.hijri.day} {data.date.hijri.month.en} {data.date.hijri.year} AH
              </div>
            </div>

            <div className="grid-3">
              {prayersList.map((p) => (
                <div key={p.name} className="card" style={{ textAlign: 'center', padding: '1.5rem' }}>
                  <Clock size={22} color="var(--color-primary)" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.3rem' }}>{p.name}</div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--color-primary)' }}>{p.time}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
