import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        padding: '3rem 0 2rem',
        marginTop: 'auto'
      }}
    >
      <div className="container">
        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
             <img
  src="/logo.png"
  alt="Noor-ul-Huda Logo"
  style={{
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    objectFit: 'contain'
  }}
/>
              <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-primary)' }}>
                Noor-ul-Huda
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
              Read • Understand • Reflect • Practice • Grow. A peaceful, distraction-free digital home for the Holy Quran and authentic Islamic knowledge.
            </p>
            <p className="bangla-text" style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              পড়ুন, বুঝুন এবং কুরআনের আলোকে জীবন গড়ুন।
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Holy Quran & Tafsir</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
              <li><Link to="/quran">All 114 Surahs</Link></li>
              <li><Link to="/quran/juz/1">30 Juz (Para) Index</Link></li>
              <li><Link to="/tafsir">Authentic Tafsir Study</Link></li>
              <li><Link to="/learning">Quran Learning & Tajweed</Link></li>
              <li><Link to="/bookmarks">My Bookmarks & Notes</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Sunnah & Daily Worship</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
              <li><Link to="/hadith">Hadith Collections</Link></li>
              <li><Link to="/dua">Daily Duas & Supplications</Link></li>
              <li><Link to="/amol">Daily Amol & Adhkar</Link></li>
              <li><Link to="/tasbih">Digital Tasbih Counter</Link></li>
              <li><Link to="/prayer-times">Prayer Times & Qibla</Link></li>
              <li><Link to="/calendar">Islamic Hijri Calendar</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.85rem' }}>Tools & Platform</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
              <li><Link to="/islamic-knowledge">Islamic Knowledge Center</Link></li>
              <li><Link to="/zakat-calculator">Zakat Calculator</Link></li>
              <li><Link to="/ramadan">Ramadan Companion</Link></li>
              <li><Link to="/about">About Noor-ul-Huda</Link></li>
              <li><Link to="/contact">Contact & Feedback</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy & Terms</Link></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.82rem',
            color: 'var(--color-text-muted)'
          }}
        >
          <div>
            © {new Date().getFullYear()} Noor-ul-Huda Islamic Digital Platform for Quran,Hadith & Tafsir .
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            Built with <Heart size={14} color="#D4AF37" /> for the Ummah
          </div>
        </div>
      </div>
    </footer>
  );
}
