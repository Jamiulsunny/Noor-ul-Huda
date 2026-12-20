import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';

export function AboutPage() {
  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '820px' }}>
        <div className="card">
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.75rem' }}>About Noor-ul-Huda</h1>
          <p style={{ marginBottom: '1rem' }}>
            <strong>Noor-ul-Huda (নূরুল হুদা)</strong> is a modern, distraction-free Quranic and Islamic digital platform designed to help readers explore the Holy Quran, understand authentic Bangla and English translations, study verified Tafsir, and practice daily Sunnah routines.
          </p>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Content Integrity & Data Attribution</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Sacred texts are sourced strictly from established, verified open Islamic repositories including AlQuran.cloud (Tanzil Uthmani text & verified translations), Quran Foundation API v4 (Tafsir Ibn Kathir & Tafsir Abu Bakr Zakaria), FawazAhmed0 Hadith API, and AlAdhan Astronomical Prayer API.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useApp();
  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '640px' }}>
        <div className="card">
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Contact & Feedback</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
            Report a translation display issue, suggest an improvement, or share feedback.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast('Thank you! Your message has been received.');
              e.target.reset();
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
          >
            <input type="text" required placeholder="Your Name" />
            <input type="email" required placeholder="Your Email" />
            <textarea rows={4} required placeholder="Write your feedback or question..." />
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function PrivacyTermsPage() {
  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '820px' }}>
        <div className="card">
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem' }}>Privacy Policy & Terms of Use</h1>
          <p style={{ marginBottom: '0.85rem' }}>
            <strong>Local-First Privacy:</strong> Your reading progress, bookmarks, personal reflection notes, Tasbih counts, and Zakat calculator figures are stored locally in your browser's storage and are never sold or shared with third parties.
          </p>
          <p style={{ color: 'var(--color-text-muted)' }}>
            <strong>Religious Content Policy:</strong> All Quranic verses, Hadith narrations, and Tafsir excerpts are presented with source citations. Users are encouraged to consult qualified local scholars for complex personal jurisprudence (Fiqh) rulings.
          </p>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="page-wrapper">
      <div className="container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--color-primary)' }}>404</h1>
        <p style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>The requested page could not be found.</p>
        <Link to="/" className="btn btn-primary">Return to Homepage</Link>
      </div>
    </div>
  );
}
