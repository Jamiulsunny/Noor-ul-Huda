import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen, Compass, Clock, Sparkles, HeartHandshake, CheckCircle2,
  Calendar, GraduationCap, Calculator, Moon, ArrowRight, Bookmark, RotateCcw
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { SURAHS_META } from '../../data/surahsMeta';
import { DUAS_DATA, DAILY_AMOL_DATA, ISLAMIC_ARTICLES } from '../../data/islamicContent';
import { getPrayerTimesByCoords } from '../../services/prayer/prayerService';

const POPULAR_SURAH_NUMS = [1, 36, 55, 56, 67, 18, 112, 113, 114];

export default function HomePage() {
  const { state, recordTasbihIncrement, showToast } = useApp();
  const navigate = useNavigate();
  const isBn = state.uiLang === 'bn';

  const [prayerData, setPrayerData] = useState(null);
  const [quickTasbih, setQuickTasbih] = useState(0);

  useEffect(() => {
    getPrayerTimesByCoords(state.location.lat, state.location.lng, state.prayerMethod, state.hijriAdjustment)
      .then(setPrayerData)
      .catch(() => setPrayerData(null));
  }, [state.location, state.prayerMethod, state.hijriAdjustment]);

  const popularSurahs = SURAHS_META.filter((s) => POPULAR_SURAH_NUMS.includes(s.number));
  const dailyDua = DUAS_DATA[0];
  const progressPercent = Math.min(100, Math.round((state.readAyahs.length / 6236) * 1000) / 10);

  const handleQuickTasbih = () => {
    setQuickTasbih((c) => c + 1);
    recordTasbihIncrement('SubhanAllah', 1);
  };

  return (
    <div>
      {/* HERO SECTION */}
      {/* HERO SECTION */}
<section
  style={{
    backgroundImage: `linear-gradient(135deg, rgba(2, 44, 34, 0.62) 0%, rgba(6, 78, 59, 0.52) 55%, rgba(4, 120, 87, 0.45) 100%), url('/hero-bg.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: '#FFFFFF',
    padding: '4.5rem 0 5rem',
    borderBottom: '3px solid #D4AF37',
    position: 'relative'
  }}
>
        <div className="container" style={{ maxWidth: '940px', textAlign: 'center' }}>
         <div
  style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '1.5rem',
    width: '100%'
  }}
>
  <span
    style={{
      fontFamily: "'Amiri Quran', 'Amiri', 'Noto Naskh Arabic', serif",
      fontSize: 'clamp(3.2rem, 5.5vw, 4.2rem)', // মোবাইলে ছোট ও ডেস্কটপে ছবির মতো বড় হবে
      fontWeight: 500,
      lineHeight: 1.7,
      color: 'rgba(253, 230, 138, 0.92)', // হালকা সোনালি; সাদা করতে চাইলে '#FFFFFF' দিন
      letterSpacing: '0.04em',
      textShadow: '0 4px 24px rgba(0, 0, 0, 0.25)',
      direction: 'rtl',
      textAlign: 'center',
      userSelect: 'none'
    }}
  >
    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
  </span>
</div>

          <h1
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: '0.85rem'
            }}
          >
           Noor-ul-Huda
          </h1>

          <p
            className="bangla-text"
            style={{
              fontSize: 'clamp(1.25rem, 2.8vw, 1.75rem)',
              fontWeight: 600,
              color: '#FDE68A',
              marginBottom: '1rem'
            }}
          >
            পড়ুন, বুঝুন এবং কুরআনের আলোকে জীবন গড়ুন
          </p>

   

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
            <Link to="/quran" className="btn btn-accent" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
              
              <span>{isBn ? 'কুরআন তিলাওয়াত শুরু করুন' : 'Read Al-Quran'}</span>
            </Link>
            <Link
              to="/islamic-knowledge"
              className="btn"
              style={{
                padding: '0.85rem 1.75rem',
                fontSize: '1rem',
                backgroundColor: 'rgba(255,255,255,0.12)',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <span>{isBn ? 'ইসলামিক জ্ঞান অন্বেষণ করুন' : 'Explore Islamic Knowledge'}</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
        {/* 1 & 2. CONTINUE READING + QURAN PROGRESS + LIVE PRAYER SUMMARY */}
        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          <div className="card">
            <div className="badge" style={{ marginBottom: '0.6rem' }}>
              {isBn ? 'সর্বশেষ পাঠ' : 'Continue Reading'}
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>
              Surah {state.lastRead.surahName}
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
              Surah {state.lastRead.surah}, Ayah {state.lastRead.ayah}
            </p>
            <Link to={`/quran/surah/${state.lastRead.surah}#ayah-${state.lastRead.ayah}`} className="btn btn-primary btn-sm">
              {isBn ? 'তিলাওয়াত চালিয়ে যান' : 'Resume Reading'} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="card">
            <div className="badge badge-gold" style={{ marginBottom: '0.6rem' }}>
               {isBn ? 'কুরআন পাঠ অগ্রগতি' : 'Quran Reading Progress'}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
              <strong style={{ fontSize: '1.25rem' }}>{state.readAyahs.length} / 6,236</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: 600 }}>{progressPercent}%</span>
            </div>
            <div style={{ height: '8px', background: 'var(--color-surface-alt)', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.9rem' }}>
              <div style={{ width: `${Math.max(2, progressPercent)}%`, height: '100%', background: 'var(--color-primary)' }} />
            </div>
            <Link to="/dashboard" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-primary)' }}>
              {isBn ? 'বিস্তারিত অগ্রগতি ও লক্ষ্য দেখুন →' : 'View Goals & Dashboard →'}
            </Link>
          </div>

          <div className="card">
            <div className="badge" style={{ marginBottom: '0.6rem' }}>
              <Clock size={13} /> {state.location.name} • {prayerData?.date?.hijri ? `${prayerData.date.hijri.day} ${prayerData.date.hijri.month.en} ${prayerData.date.hijri.year} AH` : 'Prayer Schedule'}
            </div>
            {prayerData?.timings ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem', fontSize: '0.82rem', marginBottom: '0.75rem' }}>
                <div><strong>Fajr:</strong> {prayerData.timings.Fajr}</div>
                <div><strong>Dhuhr:</strong> {prayerData.timings.Dhuhr}</div>
                <div><strong>Asr:</strong> {prayerData.timings.Asr}</div>
                <div><strong>Maghrib:</strong> {prayerData.timings.Maghrib}</div>
                <div><strong>Isha:</strong> {prayerData.timings.Isha}</div>
                <div><strong>Sunrise:</strong> {prayerData.timings.Sunrise}</div>
              </div>
            ) : (
              <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                Loading verified prayer schedule for {state.location.name}...
              </p>
            )}
            <Link to="/prayer-times" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-primary)' }}>
              {isBn ? 'সম্পূর্ণ নামাজের সময়সূচী ও কিবলা কম্পাস →' : 'Full Timetable & Qibla Compass →'}
            </Link>
          </div>
        </div>

        {/* 3 & 4. DAILY AYAH & DAILY HADITH */}
        <div className="grid-2" style={{ marginBottom: '2.75rem' }}>
          <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="badge">{isBn ? 'আজকের আয়াত' : 'Daily Ayah'}</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>Surah Ash-Sharh 94:5-6</span>
            </div>
            <p className="arabic-text" style={{ fontSize: '1.65rem', marginBottom: '0.75rem' }}>
              فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا
            </p>
            <p className="bangla-text" style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
              “নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে। অবশ্যই কষ্টের সাথেই স্বস্তি রয়েছে।”
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '0.9rem' }}>
              "For indeed, with hardship [will be] ease. Indeed, with hardship [will be] ease." (Quran 94:5-6)
            </p>
            <Link to="/quran/surah/94" className="btn btn-outline btn-sm">
              {isBn ? 'সূরা আল-ইনশিরাহ পড়ুন' : 'Read Surah Ash-Sharh'}
            </Link>
          </div>

          <div className="card" style={{ borderLeft: '4px solid var(--color-accent)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="badge badge-gold">{isBn ? 'আজকের হাদীস' : 'Daily Hadith'}</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>Sahih al-Bukhari 5027</span>
            </div>
            <p className="arabic-text" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
              خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
            </p>
            <p className="bangla-text" style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
              “তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শেখে এবং অন্যকে তা শেখায়।”
            </p>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginBottom: '0.9rem' }}>
              "The best among you (Muslims) are those who learn the Quran and teach it." — Sahih al-Bukhari 5027 (Sahih)
            </p>
            <Link to="/hadith" className="btn btn-outline btn-sm">
              {isBn ? 'হাদীস ভান্ডার দেখুন' : 'Explore Hadith Library'}
            </Link>
          </div>
        </div>

        {/* 6 & 7. POPULAR SURAHS */}
        <section style={{ marginBottom: '2.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 700 }}>
                {isBn ? 'জনপ্রিয় সূরাসমূহ ও আল-কুরআন' : 'Popular Surahs & Holy Quran'}
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                {isBn ? '১১৪টি সূরা ও ৩০ পারা পূর্ণাঙ্গ আরবি, বাংলা ও ইংরেজি অনুবাদসহ' : 'Access all 114 Surahs and 30 Juz with audio recitation & Tafsir'}
              </p>
            </div>
            <Link to="/quran" className="btn btn-primary btn-sm">
              {isBn ? 'সকল ১১৪টি সূরা দেখুন' : 'View All 114 Surahs'} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {popularSurahs.map((s) => (
              <Link key={s.number} to={`/quran/surah/${s.number}`} className="card card-hover" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-primary-soft)',
                      color: 'var(--color-primary)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem'
                    }}
                  >
                    {s.number}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{s.englishName} <span className="bangla-text" style={{ fontWeight: 500, fontSize: '0.9rem' }}>({s.banglaName})</span></div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{s.meaningEn} • {s.verses} Ayahs</div>
                  </div>
                </div>
                <div className="arabic-text" style={{ fontSize: '1.35rem', color: 'var(--color-primary)' }}>
                  {s.name}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5, 8 & 9. DAILY DUA, DAILY ADHKAR & INTERACTIVE TASBIH WIDGET */}
        <div className="grid-3" style={{ marginBottom: '2.75rem' }}>
          {/* Daily Dua */}
          <div className="card">
            <div className="badge" style={{ marginBottom: '0.65rem' }}>
               {isBn ? 'দৈনিক দোয়া' : 'Daily Dua'}
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{isBn ? dailyDua.titleBn : dailyDua.titleEn}</h3>
            <p className="arabic-text" style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>
              {dailyDua.arabic}
            </p>
            <p className="bangla-text" style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>
              {dailyDua.bangla.slice(0, 125)}...
            </p>
            <Link to="/dua" className="btn btn-outline btn-sm">
              {isBn ? 'সকল দোয়া পড়ুন' : 'Browse All Duas'}
            </Link>
          </div>

          {/* Daily Adhkar Checklist Preview */}
          <div className="card">
            <div className="badge" style={{ marginBottom: '0.65rem' }}>
              <CheckCircle2 size={13} /> {isBn ? 'দৈনিক আমল ও যিকির' : 'Daily Adhkar & Amol'}
            </div>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>{isBn ? 'আজকের গুরুত্বপূর্ণ আমল' : 'Essential Daily Practices'}</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.88rem', marginBottom: '0.95rem' }}>
              {DAILY_AMOL_DATA.slice(0, 4).map((a) => (
                <li key={a.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={15} color="var(--color-primary)" />
                  <span>{isBn ? a.titleBn : a.titleEn}</span>
                </li>
              ))}
            </ul>
            <Link to="/amol" className="btn btn-outline btn-sm">
              {isBn ? 'আমল ট্র্যাকার খুলুন' : 'Open Daily Amol Tracker'}
            </Link>
          </div>

          {/* Interactive Mini Tasbih Counter */}
          <div className="card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>
                {isBn ? 'ডিজিটাল তাসবীহ' : 'Digital Tasbih'}
              </div>
              <div className="arabic-text" style={{ textAlign: 'center', fontSize: '1.55rem', color: 'var(--color-primary)' }}>
                سُبْحَانَ اللَّهِ
              </div>
              <div style={{ fontSize: '2.35rem', fontWeight: 800, margin: '0.35rem 0' }}>{quickTasbih}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                Today's Total Dhikr: <strong>{state.tasbihStats.todayCount}</strong>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <button onClick={handleQuickTasbih} className="btn btn-primary" style={{ flex: 1 }}>
                Count +1
              </button>
              <button onClick={() => setQuickTasbih(0)} className="btn btn-outline btn-sm" aria-label="Reset">
                <RotateCcw size={15} />
              </button>
              <Link to="/tasbih" className="btn btn-outline btn-sm">Full</Link>
            </div>
          </div>
        </div>

        {/* 10, 11, 12, 13. EXPLORE ALL ISLAMIC MODULES */}
        <section style={{ marginBottom: '2.75rem' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '1.15rem' }}>
            {isBn ? 'ইসলামিক শিক্ষা ও প্রয়োজনীয় টুলস' : 'Islamic Learning & Digital Tools'}
          </h2>
          <div className="grid-4">
            <Link to="/learning" className="card card-hover">
              <GraduationCap size={26} color="var(--color-primary)" style={{ marginBottom: '0.65rem' }} />
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{isBn ? 'কুরআন শিক্ষা কেন্দ্র' : 'Quran Learning Center'}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                Arabic alphabet, Harakat, Tajweed rules, and interactive quizzes for beginners.
              </p>
            </Link>

            <Link to="/calendar" className="card card-hover">
              <Calendar size={26} color="var(--color-primary)" style={{ marginBottom: '0.65rem' }} />
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{isBn ? 'ইসলামিক হিজরি ক্যালেন্ডার' : 'Islamic Hijri Calendar'}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                Monthly Hijri dates with Bangladesh moon-sighting adjustment, Ramadan & Eid dates.
              </p>
            </Link>

            <Link to="/zakat-calculator" className="card card-hover">
              <Calculator size={26} color="var(--color-primary)" style={{ marginBottom: '0.65rem' }} />
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{isBn ? 'যাকাত ক্যালকুলেটর' : 'Zakat Calculator'}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                Calculate annual Zakat on cash, gold, silver, business assets & investments with Nisab notes.
              </p>
            </Link>

            <Link to="/ramadan" className="card card-hover">
              <Moon size={26} color="var(--color-primary)" style={{ marginBottom: '0.65rem' }} />
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{isBn ? 'রমজান কম্প্যানিয়ন' : 'Ramadan Companion'}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
                Sehri & Iftar times, 30-day Quran Khatam planner, Ramadan Duas & fasting tracker.
              </p>
            </Link>
          </div>
        </section>

        {/* FEATURED ARTICLES */}
        <section style={{ marginBottom: '2.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 700 }}>
              {isBn ? 'নির্বাচিত ইসলামিক প্রবন্ধ' : 'Featured Islamic Articles'}
            </h2>
            <Link to="/islamic-knowledge" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-primary)' }}>
              {isBn ? 'সকল প্রবন্ধ দেখুন →' : 'All Articles →'}
            </Link>
          </div>
          <div className="grid-3">
            {ISLAMIC_ARTICLES.map((art) => (
              <div key={art.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span className="badge" style={{ marginBottom: '0.6rem' }}>{art.category}</span>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{isBn ? art.titleBn : art.titleEn}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>
                    {isBn ? art.summaryBn : art.summaryEn}
                  </p>
                </div>
                <Link to="/islamic-knowledge" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  {isBn ? 'বিস্তারিত পড়ুন →' : 'Read Article →'}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* COMMUNITY / REMINDER SUBSCRIPTION */}
        <section className="card" style={{ background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)', textAlign: 'center', padding: '2.25rem 1.5rem' }}>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
            {isBn ? 'দৈনিক কুরআন ও হাদীস রিমাইন্ডার পান' : 'Stay Connected with Daily Quran & Sunnah'}
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', maxWidth: '560px', margin: '0 auto 1.25rem' }}>
            Bookmark your favorite Ayahs, set daily reading goals, and track your spiritual consistency on your personal dashboard.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast('Subscribed to daily Quranic reminders!');
              e.target.reset();
            }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem', maxWidth: '460px', margin: '0 auto' }}
          >
            <input type="email" required placeholder="Enter your email address" style={{ flex: '1 1 240px' }} />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </section>
      </div>
    </div>
  );
}
