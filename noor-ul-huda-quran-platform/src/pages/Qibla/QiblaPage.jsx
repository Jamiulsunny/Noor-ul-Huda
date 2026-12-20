import React, { useState, useEffect } from 'react';
import { Compass, MapPin } from 'lucide-react';
import { BANGLADESH_CITIES } from '../../constants/config';
import { calculateQiblaBearing } from '../../services/prayer/prayerService';
import { useApp } from '../../contexts/AppContext';

export default function QiblaPage() {
  const { state, updateSettings, showToast } = useApp();
  const [deviceHeading, setDeviceHeading] = useState(null);

  const qiblaBearing = calculateQiblaBearing(state.location.lat, state.location.lng);

  useEffect(() => {
    const handleOrientation = (e) => {
      if (typeof e.webkitCompassHeading === 'number') {
        setDeviceHeading(e.webkitCompassHeading);
      } else if (e.alpha !== null) {
        setDeviceHeading(360 - e.alpha);
      }
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const handleUseGPS = () => {
    if (!navigator.geolocation) return;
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
        showToast('Qibla bearing updated from GPS coordinates');
      },
      () => showToast('GPS permission denied. Using selected city coordinates.')
    );
  };

  const needleRotation = deviceHeading !== null ? (qiblaBearing - deviceHeading + 360) % 360 : qiblaBearing;

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Qibla Direction Finder (কিবলা কম্পাস)
        </h1>
       

        <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <select
            value={state.location.name}
            onChange={(e) => {
              const found = BANGLADESH_CITIES.find((c) => c.name === e.target.value);
              if (found) updateSettings({ location: found });
            }}
          >
            {BANGLADESH_CITIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name} ({c.nameBn})</option>
            ))}
          </select>
          <button onClick={handleUseGPS} className="btn btn-primary btn-sm">
            <MapPin size={15} /> Use My GPS
          </button>
        </div>

        {/* Visual Compass */}
        <div className="card" style={{ padding: '2.5rem 1.5rem' }}>
          <div
            style={{
              width: '230px',
              height: '230px',
              borderRadius: '50%',
              border: '4px solid var(--color-primary)',
              margin: '0 auto 1.5rem',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--color-surface-alt)'
            }}
          >
            <span style={{ position: 'absolute', top: '8px', fontWeight: 700, fontSize: '0.85rem' }}>N (0°)</span>
            <span style={{ position: 'absolute', right: '10px', fontWeight: 700, fontSize: '0.85rem' }}>E</span>
            <span style={{ position: 'absolute', bottom: '8px', fontWeight: 700, fontSize: '0.85rem' }}>S</span>
            <span style={{ position: 'absolute', left: '10px', fontWeight: 700, fontSize: '0.85rem' }}>W</span>

            {/* Qibla Pointer */}
            <div
              style={{
                transform: `rotate(${needleRotation}deg)`,
                transition: 'transform 0.35s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '12px solid transparent',
                  borderRight: '12px solid transparent',
                  borderBottom: '75px solid #D4AF37'
                }}
              />
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#064E3B' }} />
              <div style={{ width: '4px', height: '55px', background: 'var(--color-text-muted)' }} />
            </div>
          </div>

          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>
            <Compass size={22} style={{ display: 'inline', marginRight: '0.4rem' }} />
            {qiblaBearing.toFixed(1)}° from True North
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            {deviceHeading !== null
              ? 'Live device compass sensor active.'
              : 'On desktop devices without a magnetometer, align North (0°) using a reference map and face the gold pointer angle.'}
          </p>
        </div>
      </div>
    </div>
  );
}
