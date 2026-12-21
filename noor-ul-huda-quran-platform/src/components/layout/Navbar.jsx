import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen, Moon, Sun, Search, Menu, X, Bookmark, User, Globe, Compass, Clock, Sparkles
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function Navbar({ onOpenSearch }) {
  const { state, updateSettings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    updateSettings({ theme: state.theme === 'light' ? 'dark' : 'light' });
  };

  const toggleUiLang = () => {
    updateSettings({ uiLang: state.uiLang === 'en' ? 'bn' : 'en' });
  };

  const isBn = state.uiLang === 'bn';

  const navItems = [
    { to: '/', labelEn: 'Home', labelBn: 'হোম' },
    { to: '/quran', labelEn: 'Al-Quran', labelBn: 'আল-কুরআন' },
    { to: '/tafsir', labelEn: 'Tafsir', labelBn: 'তাফসীর' },
    { to: '/hadith', labelEn: 'Hadith', labelBn: 'হাদীস' },
    { to: '/dua', labelEn: 'Duas', labelBn: 'দোয়া' },
    { to: '/amol', labelEn: 'Daily Amol', labelBn: 'দৈনিক আমল' },
    { to: '/tasbih', labelEn: 'Tasbih', labelBn: 'তাসবীহ' },
    { to: '/prayer-times', labelEn: 'Prayer & Qibla', labelBn: 'নামাজ ও কিবলা' },
    { to: '/calendar', labelEn: 'Hijri Calendar', labelBn: 'হিজরি ক্যালেন্ডার' },
    { to: '/learning', labelEn: 'Learning', labelBn: 'কুরআন শিক্ষা' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px',
          gap: '1rem'
        }}
      >
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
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
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.12rem', letterSpacing: '-0.02em', color: 'var(--color-primary)' }}>
              Al-Quran
            </div>
            <div className="bangla-text" style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', lineHeight: 1 }}>
               
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
       {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.15rem',
            flexWrap: 'nowrap'
          }}
          className="desktop-nav"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                padding: '0.4rem 0.52rem', // জায়গা বাঁচাতে প্যাডিং একটু কমানো হয়েছে
                borderRadius: '8px',
                fontSize: '0.82rem', // ফন্ট সাইজ সামান্য ছোট করা হয়েছে
                fontWeight: isActive ? 600 : 500,
                whiteSpace: 'nowrap',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                backgroundColor: isActive ? 'var(--color-primary-soft)' : 'transparent',
                transition: 'all 0.15s ease'
              })}
            >
              {isBn ? item.labelBn : item.labelEn}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
          <button
            onClick={onOpenSearch}
            className="btn btn-outline btn-sm"
            aria-label="Global Search"
            title="Search Quran, Hadith, Duas"
          >
            <Search size={16} />
            <span className="hide-mobile">{isBn ? 'অনুসন্ধান' : 'Search'}</span>
          </button>

          <button
            onClick={toggleUiLang}
            className="btn btn-outline btn-sm"
            aria-label="Switch Interface Language"
            title="Switch English / বাংলা"
          >
            <Globe size={16} />
            <span>{isBn ? 'EN' : 'বাংলা'}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="btn btn-outline btn-sm"
            aria-label="Toggle Dark Mode"
            title="Toggle Light / Dark Theme"
          >
            {state.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            onClick={() => navigate('/bookmarks')}
            className="btn btn-outline btn-sm hide-mobile"
            aria-label="Bookmarks"
            title="Bookmarks & Notes"
          >
            <Bookmark size={16} />
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="btn btn-primary btn-sm hide-mobile"
            aria-label="User Dashboard"
          >
            
{state.user?.avatar ? (
  <img
    src={state.user.avatar}
    alt="Profile"
    style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #FDE68A' }}
  />
) : (
  <User size={16} />
)}
            <span
  style={{
    maxWidth: '180px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  }}
  title={state.user?.name}
>
  {state.user ? state.user.name : (isBn ? 'ড্যাশবোর্ড' : 'Dashboard')}
</span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="btn btn-outline btn-sm mobile-menu-btn"
            aria-label="Toggle Mobile Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            padding: '1rem 1.25rem 1.5rem'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                style={({ isActive }) => ({
                  padding: '0.6rem 0.8rem',
                  borderRadius: '8px',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  backgroundColor: isActive ? 'var(--color-primary-soft)' : 'var(--color-surface-alt)',
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text)'
                })}
              >
                {isBn ? item.labelBn : item.labelEn}
              </NavLink>
            ))}
            <Link
              to="/islamic-knowledge"
              onClick={() => setMobileOpen(false)}
              style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--color-surface-alt)', fontSize: '0.92rem' }}
            >
              {isBn ? 'ইসলামিক জ্ঞান' : 'Knowledge Center'}
            </Link>
            <Link
              to="/zakat-calculator"
              onClick={() => setMobileOpen(false)}
              style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--color-surface-alt)', fontSize: '0.92rem' }}
            >
              {isBn ? 'যাকাত ক্যালকুলেটর' : 'Zakat Calculator'}
            </Link>
            <Link
              to="/ramadan"
              onClick={() => setMobileOpen(false)}
              style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--color-surface-alt)', fontSize: '0.92rem' }}
            >
              {isBn ? 'রমজান কম্প্যানিয়ন' : 'Ramadan Companion'}
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', background: 'var(--color-primary-soft)', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.92rem' }}
            >
              {isBn ? 'ব্যক্তিগত ড্যাশবোর্ড' : 'My Dashboard'}
            </Link>
          </div>
        </div>
      )}

   <style>{`
        @media (max-width: 1240px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 1241px) {
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 640px) {
          .hide-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
