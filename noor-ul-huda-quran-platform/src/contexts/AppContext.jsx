import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { getAyahAudioUrl } from '../services/quran/quranService';

const AppContext = createContext(null);

const STORAGE_KEY = 'noor_ul_huda_state_v1';

const defaultState = {
  theme: 'light',
  lang: 'both', // 'bn' | 'en' | 'both'
  uiLang: 'en', // 'en' | 'bn'
  arabicSize: 1.95,
  banglaSize: 1.08,
  englishSize: 1.0,
  showBangla: true,
  showEnglish: true,
  mushafMode: false,
  bnEdition: 'bn.bengali',
  enEdition: 'en.sahih',
  reciter: 'ar.alafasy',
  bookmarks: [], // { type: 'ayah'|'hadith'|'dua', id, title, subtitle, link, createdAt }
  notes: {}, // { "2:255": "Personal reflection..." }
  ayahEdits: {}, // { "2:255": { arabic: "...", bangla: "...", english: "..." } }
  lastRead: { surah: 1, ayah: 1, surahName: 'Al-Fatihah' },
  readAyahs: [], // array of "surah:ayah"
  dailyGoalAyahs: 15,
  completedAmol: [], // array of amol ids for today
  tasbihStats: { totalAllTime: 0, todayCount: 0, lastDate: new Date().toDateString(), history: [] },
  memorizedSurahs: [], // array of surah numbers
  location: { name: 'Dhaka', nameBn: 'ঢাকা', lat: 23.8103, lng: 90.4125 },
  prayerMethod: 1,
  hijriAdjustment: -1, // Bangladesh commonly observes -1 day relative to Umm al-Qura astronomical calculation
  user: null
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const today = new Date().toDateString();
        if (parsed.tasbihStats?.lastDate !== today) {
          parsed.tasbihStats = { ...parsed.tasbihStats, todayCount: 0, lastDate: today };
        }
        return { ...defaultState, ...parsed };
      }
    } catch {
      // fallback to default
    }
    return defaultState;
  });

  // Global Audio Player State
  const audioRef = useRef(new Audio());
  const [audioState, setAudioState] = useState({
    isPlaying: false,
    currentAyah: null, // { globalNumber, surahNumber, numberInSurah, surahName }
    playlist: [], // array of ayahs in active surah
    repeatMode: 'none', // 'none' | 'ayah' | 'surah'
    playbackRate: 1,
    volume: 1,
    progress: 0,
    duration: 0,
    error: null
  });

  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage quota ignore
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--arabic-size', `${state.arabicSize}rem`);
    document.documentElement.style.setProperty('--bangla-size', `${state.banglaSize}rem`);
    document.documentElement.style.setProperty('--english-size', `${state.englishSize}rem`);
  }, [state.theme, state.arabicSize, state.banglaSize, state.englishSize]);

  // Audio event bindings
  useEffect(() => {
    const audio = audioRef.current;

    const onTimeUpdate = () => {
      setAudioState((prev) => ({
        ...prev,
        progress: audio.currentTime,
        duration: audio.duration || 0
      }));
    };

    const onEnded = () => {
      setAudioState((prev) => {
        if (prev.repeatMode === 'ayah') {
          audio.currentTime = 0;
          audio.play().catch(() => {});
          return prev;
        }
        const idx = prev.playlist.findIndex((a) => a.number === prev.currentAyah?.globalNumber);
        if (idx !== -1 && idx + 1 < prev.playlist.length) {
          const next = prev.playlist[idx + 1];
          const url = getAyahAudioUrl(next.number, state.reciter);
          audio.src = url;
          audio.playbackRate = prev.playbackRate;
          audio.play().catch(() => {});
          return {
            ...prev,
            isPlaying: true,
            currentAyah: {
              globalNumber: next.number,
              surahNumber: prev.currentAyah.surahNumber,
              numberInSurah: next.numberInSurah,
              surahName: prev.currentAyah.surahName
            }
          };
        } else if (prev.repeatMode === 'surah' && prev.playlist.length > 0) {
          const first = prev.playlist[0];
          audio.src = getAyahAudioUrl(first.number, state.reciter);
          audio.play().catch(() => {});
          return {
            ...prev,
            isPlaying: true,
            currentAyah: {
              globalNumber: first.number,
              surahNumber: prev.currentAyah.surahNumber,
              numberInSurah: first.numberInSurah,
              surahName: prev.currentAyah.surahName
            }
          };
        }
        return { ...prev, isPlaying: false };
      });
    };

    const onError = () => {
      setAudioState((prev) => ({
        ...prev,
        isPlaying: false,
        error: 'Audio stream unavailable for this reciter/verse.'
      }));
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [state.reciter]);

  const playAyah = (ayahObj, playlist = []) => {
    const audio = audioRef.current;
    const url = getAyahAudioUrl(ayahObj.globalNumber, state.reciter);
    audio.src = url;
    audio.playbackRate = audioState.playbackRate;
    audio.volume = audioState.volume;
    audio.play()
      .then(() => {
        setAudioState((prev) => ({
          ...prev,
          isPlaying: true,
          currentAyah: ayahObj,
          playlist: playlist.length ? playlist : prev.playlist,
          error: null
        }));
      })
      .catch(() => {
        setAudioState((prev) => ({
          ...prev,
          isPlaying: false,
          error: 'Click play again to start audio playback.'
        }));
      });
  };

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audioState.currentAyah) return;
    if (audioState.isPlaying) {
      audio.pause();
      setAudioState((p) => ({ ...p, isPlaying: false }));
    } else {
      audio.play().then(() => setAudioState((p) => ({ ...p, isPlaying: true }))).catch(() => {});
    }
  };

  const stopAudio = () => {
    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0;
    setAudioState((p) => ({ ...p, isPlaying: false, currentAyah: null }));
  };

  const skipAyah = (direction) => {
    const { playlist, currentAyah } = audioState;
    if (!currentAyah || !playlist.length) return;
    const idx = playlist.findIndex((a) => a.number === currentAyah.globalNumber);
    const nextIdx = idx + direction;
    if (nextIdx >= 0 && nextIdx < playlist.length) {
      const target = playlist[nextIdx];
      playAyah({
        globalNumber: target.number,
        surahNumber: currentAyah.surahNumber,
        numberInSurah: target.numberInSurah,
        surahName: currentAyah.surahName
      }, playlist);
    }
  };

  const updateSettings = (patch) => {
    setState((prev) => ({ ...prev, ...patch }));
  };

  const toggleBookmark = (item) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id && b.type === item.type);
      const updated = exists
        ? prev.bookmarks.filter((b) => !(b.id === item.id && b.type === item.type))
        : [{ ...item, createdAt: new Date().toISOString() }, ...prev.bookmarks];
      showToast(exists ? 'Removed from bookmarks' : 'Saved to bookmarks');
      return { ...prev, bookmarks: updated };
    });
  };

  const isBookmarked = (type, id) => {
    return state.bookmarks.some((b) => b.type === type && b.id === id);
  };

  const saveNote = (verseKey, text) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (!text.trim()) {
        delete nextNotes[verseKey];
      } else {
        nextNotes[verseKey] = text.trim();
      }
      showToast('Personal note saved');
      return { ...prev, notes: nextNotes };
    });
  };

  const saveAyahEdit = (verseKey, editedData) => {
  setState((prev) => ({
    ...prev,
    ayahEdits: {
      ...(prev.ayahEdits || {}),
      [verseKey]: editedData
    }
  }));
  showToast(`Ayah ${verseKey} updated locally`);
};

const resetAyahEdit = (verseKey) => {
  setState((prev) => {
    const nextEdits = { ...(prev.ayahEdits || {}) };
    delete nextEdits[verseKey];
    return { ...prev, ayahEdits: nextEdits };
  });
  showToast(`Ayah ${verseKey} restored to original`);
};

  const markAyahRead = (surah, ayah, surahName) => {
    const key = `${surah}:${ayah}`;
    setState((prev) => {
      const set = new Set(prev.readAyahs);
      set.add(key);
      return {
        ...prev,
        lastRead: { surah, ayah, surahName },
        readAyahs: Array.from(set)
      };
    });
  };

  const toggleAmolComplete = (amolId) => {
    setState((prev) => {
      const exists = prev.completedAmol.includes(amolId);
      const next = exists
        ? prev.completedAmol.filter((id) => id !== amolId)
        : [...prev.completedAmol, amolId];
      return { ...prev, completedAmol: next };
    });
  };

  const recordTasbihIncrement = (dhikrName, countDelta = 1) => {
    setState((prev) => {
      const today = new Date().toDateString();
      const baseToday = prev.tasbihStats.lastDate === today ? prev.tasbihStats.todayCount : 0;
      return {
        ...prev,
        tasbihStats: {
          ...prev.tasbihStats,
          totalAllTime: Math.max(0, prev.tasbihStats.totalAllTime + countDelta),
          todayCount: Math.max(0, baseToday + countDelta),
          lastDate: today
        }
      };
    });
  };

  const toggleMemorizedSurah = (surahNum) => {
    setState((prev) => {
      const exists = prev.memorizedSurahs.includes(surahNum);
      const next = exists
        ? prev.memorizedSurahs.filter((n) => n !== surahNum)
        : [...prev.memorizedSurahs, surahNum];
      return { ...prev, memorizedSurahs: next };
    });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        updateSettings,
        toggleBookmark,
        isBookmarked,
        saveNote,
        markAyahRead,
        toggleAmolComplete,
        recordTasbihIncrement,
        toggleMemorizedSurah,
        audioState,
        setAudioState,
        audioRef,
        playAyah,
        saveAyahEdit,
        resetAyahEdit,
        togglePlayPause,
        stopAudio,
        skipAyah,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
