import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, BookOpen, Sparkles, User } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function MobileBottomNav({ onOpenSearch }) {
  const { state } = useApp();
  const navigate = useNavigate();
  const isBn = state.uiLang === 'bn';

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile App Navigation">
      {/* 1. Home */}
      <NavLink
        to="/"
        end
        className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}
      >
        <Home size={21} />
        <span>{isBn ? 'হোম' : 'Home'}</span>
      </NavLink>

      {/* 2. Search */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="mbn-item"
        aria-label="Search"
      >
        <Search size={21} />
        <span>{isBn ? 'খুঁজুন' : 'Search'}</span>
      </button>

      {/* 3. Center Floating Al-Quran Button */}
      <div className="mbn-center-wrap">
        <button
          type="button"
          onClick={() => navigate('/quran')}
          className="mbn-center-btn"
          aria-label="Al-Quran"
        >
          <BookOpen size={24} />
        </button>
        <span className="mbn-center-label">{isBn ? 'কুরআন' : 'Quran'}</span>
      </div>

      {/* 4. Tasbih */}
      <NavLink
        to="/tasbih"
        className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}
      >
        <Sparkles size={21} />
        <span>{isBn ? 'তাসবীহ' : 'Tasbih'}</span>
      </NavLink>

      {/* 5. Profile / Dashboard */}
      <NavLink
        to="/dashboard"
        className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}
      >
        <User size={21} />
        <span>{isBn ? 'প্রোফাইল' : 'Profile'}</span>
      </NavLink>
    </nav>
  );
}