import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AudioPlayerBar from './components/layout/AudioPlayerBar';

import MobileBottomNav from './components/layout/MobileBottomNav';
import GlobalSearchModal from './components/common/GlobalSearchModal';

import HomePage from './pages/Home/HomePage';
import QuranIndexPage from './pages/Quran/QuranIndexPage';
import SurahReaderPage from './pages/Quran/SurahReaderPage';
import JuzReaderPage from './pages/Quran/JuzReaderPage';
import TafsirPage from './pages/Tafsir/TafsirPage';
import HadithPage from './pages/Hadith/HadithPage';
import DuaPage from './pages/Dua/DuaPage';
import AmolPage from './pages/Amol/AmolPage';
import TasbihPage from './pages/Tasbih/TasbihPage';
import CalendarPage from './pages/Calendar/CalendarPage';
import PrayerTimesPage from './pages/PrayerTimes/PrayerTimesPage';
import QiblaPage from './pages/Qibla/QiblaPage';
import LearningPage from './pages/Learning/LearningPage';
import IslamicKnowledgePage from './pages/IslamicKnowledge/IslamicKnowledgePage';
import ZakatCalculatorPage from './pages/Tools/ZakatCalculatorPage';
import RamadanPage from './pages/Tools/RamadanPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import BookmarksPage from './pages/Dashboard/BookmarksPage';
import { AboutPage, ContactPage, PrivacyTermsPage, NotFoundPage } from './pages/Static/StaticPages';

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { toast } = useApp();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quran" element={<QuranIndexPage />} />
          <Route path="/quran/surah/:surahId" element={<SurahReaderPage />} />
          <Route path="/quran/juz/:juzId" element={<JuzReaderPage />} />
          <Route path="/tafsir" element={<TafsirPage />} />
          <Route path="/hadith" element={<HadithPage />} />
          <Route path="/hadith/:collectionId" element={<HadithPage />} />
          <Route path="/dua" element={<DuaPage />} />
          <Route path="/dua/:category" element={<DuaPage />} />
          <Route path="/amol" element={<AmolPage />} />
          <Route path="/tasbih" element={<TasbihPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/prayer-times" element={<PrayerTimesPage />} />
          <Route path="/qibla" element={<QiblaPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/learning/:lessonId" element={<LearningPage />} />
          <Route path="/islamic-knowledge" element={<IslamicKnowledgePage />} />
          <Route path="/zakat-calculator" element={<ZakatCalculatorPage />} />
          <Route path="/ramadan" element={<RamadanPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<DashboardPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyTermsPage />} />
          <Route path="/terms" element={<PrivacyTermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <AudioPlayerBar />

       <MobileBottomNav onOpenSearch={() => setSearchOpen(true)} />
      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            bottom: '5rem',
            right: '1.25rem',
            zIndex: 110,
            backgroundColor: '#064E3B',
            color: '#FFFFFF',
            padding: '0.65rem 1.1rem',
            borderRadius: '10px',
            boxShadow: 'var(--shadow-lg)',
            fontSize: '0.88rem',
            fontWeight: 600,
            border: '1px solid #D4AF37'
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </BrowserRouter>
  );
}
