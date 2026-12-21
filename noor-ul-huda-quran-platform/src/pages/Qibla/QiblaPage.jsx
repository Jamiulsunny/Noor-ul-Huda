import React, { useState, useEffect, useCallback } from 'react';
import { Compass, MapPin, Navigation } from 'lucide-react';
import { BANGLADESH_CITIES } from '../../constants/config';
import { calculateQiblaBearing } from '../../services/prayer/prayerService';
import { useApp } from '../../contexts/AppContext';

export default function QiblaPage() {
  const { state, updateSettings, showToast } = useApp();
  const [deviceHeading, setDeviceHeading] = useState(null);
  const [compassActive, setCompassActive] = useState(false);

  const qiblaBearing = calculateQiblaBearing(state.location.lat, state.location.lng);

  // কম্পাস সেন্সর ডেটা হ্যান্ডেল করার ফাংশন
  const handleOrientation = useCallback((e) => {
    let heading = null;

    if (typeof e.webkitCompassHeading === 'number') {
      // iPhone / Safari
      heading = e.webkitCompassHeading;
    } else if (e.alpha !== null) {
      // Android / Chrome (absolute orientation হলে আরও নির্ভুল)
      heading = 360 - e.alpha;
    }

    if (heading !== null) {
      setDeviceHeading(heading);
    }
  }, []);

  // লাইভ কম্পাস চালু করার ফাংশন (iOS পারমিশনসহ)
  const startLiveCompass = async () => {
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      try {
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission === 'granted') {
          window.addEventListener('deviceorientation', handleOrientation, true);
          setCompassActive(true);
          showToast('লাইভ কম্পাস চালু হয়েছে');
        } else {
          showToast('কম্পাস ব্যবহারের পারমিশন দেওয়া হয়নি।');
        }
      } catch (err) {
        showToast('কম্পাস চালু করতে সমস্যা হয়েছে।');
      }
    } else if ('DeviceOrientationEvent' in window) {
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      window.addEventListener('deviceorientation', handleOrientation, true);
      setCompassActive(true);
      showToast('মোবাইল সেন্সর থাকলে কম্পাস লাইভ ঘুরবে।');
    } else {
      showToast('আপনার ডিভাইসে কম্পাস সেন্সর সাপোর্ট করে না।');
    }
  };

  useEffect(() => {
    // Android-এ বাটন ছাড়াই অটো চালুর চেষ্টা করবে
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission !== 'function'
    ) {
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      window.addEventListener('deviceorientation', handleOrientation, true);
    }

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [handleOrientation]);

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      showToast('আপনার ব্রাউজারে GPS সাপোর্ট করে না।');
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
        showToast('Qibla bearing updated from GPS coordinates');
      },
      () => showToast('GPS permission denied. Using selected city coordinates.')
    );
  };

  // কম্পাস ডায়াল এবং কাঁটার ঘূর্ণন
  const dialRotation = deviceHeading !== null ? -deviceHeading : 0;
  const needleRotation = qiblaBearing;

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Qibla Direction Finder (কিবলা কম্পাস)
        </h1>

        <div
          className="card"
          style={{
            marginBottom: '1.5rem',
            display: 'flex',
            gap: '0.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}
        >
          <select
            value={state.location.name}
            onChange={(e) => {
              const found = BANGLADESH_CITIES.find((c) => c.name === e.target.value);
              if (found) updateSettings({ location: found });
            }}
          >
            {BANGLADESH_CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.nameBn})
              </option>
            ))}
          </select>

          <button onClick={handleUseGPS} className="btn btn-primary btn-sm">
            <MapPin size={15} /> Use My GPS
          </button>

          {!compassActive && deviceHeading === null && (
            <button onClick={startLiveCompass} className="btn btn-accent btn-sm">
              <Navigation size={15} /> Enable Live Compass
            </button>
          )}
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
              background: 'var(--color-surface-alt)',
              transform: `rotate(${dialRotation}deg)`,
              transition: 'transform 0.15s ease-out'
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
              ? 'লাইভ কম্পাস চালু আছে। ফোনটি সমতল রেখে ঘোরান।'
              : 'লাইভ কম্পাস ব্যবহার করতে মোবাইল ফোন থেকে ওপেন করে "Enable Live Compass" বাটনে ক্লিক করুন। ডেস্কটপ বা ল্যাপটপে সেন্সর না থাকায় এটি শুধু সঠিক কোণ (angle) দেখাবে।'}
          </p>
        </div>
      </div>
    </div>
  );
}