import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, HelpCircle } from 'lucide-react';
import { LEARNING_LESSONS } from '../../data/islamicContent';
import { useApp } from '../../contexts/AppContext';

export default function LearningPage() {
  const { showToast } = useApp();
  const [activeLessonId, setActiveLessonId] = useState(LEARNING_LESSONS[0].id);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [quizAnswer, setQuizAnswer] = useState(null);

  const lesson = LEARNING_LESSONS.find((l) => l.id === activeLessonId) || LEARNING_LESSONS[0];

  const handleQuizSubmit = (idx) => {
    setQuizAnswer(idx);
    if (idx === lesson.quiz.answerIndex) {
      if (!completedLessons.includes(lesson.id)) {
        setCompletedLessons([...completedLessons, lesson.id]);
      }
      showToast('Correct answer! Lesson marked completed.');
    } else {
      showToast('Try again! Review the lesson summary above.');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>Quran Learning & Tajweed Center (কুরআন শিক্ষা)</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Interactive Qaida & Tajweed lessons for beginners and learners. Completed: <strong>{completedLessons.length}/{LEARNING_LESSONS.length}</strong>
          </p>
        </div>

        <div className="grid-2" style={{ gridTemplateColumns: 'minmax(260px, 1fr) 2fr', alignItems: 'start' }}>
          {/* Lesson Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {LEARNING_LESSONS.map((l) => {
              const isDone = completedLessons.includes(l.id);
              const isActive = l.id === lesson.id;
              return (
                <button
                  key={l.id}
                  onClick={() => {
                    setActiveLessonId(l.id);
                    setQuizAnswer(null);
                  }}
                  className="card"
                  style={{
                    textAlign: 'left',
                    borderColor: isActive ? 'var(--color-primary)' : undefined,
                    backgroundColor: isActive ? 'var(--color-primary-soft)' : undefined
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <span className="badge">{l.level}</span>
                    {isDone && <CheckCircle2 size={16} color="var(--color-success)" />}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{l.titleEn}</div>
                  <div className="bangla-text" style={{ fontSize: '0.86rem', color: 'var(--color-primary)' }}>{l.titleBn}</div>
                </button>
              );
            })}
          </div>

          {/* Active Lesson Workspace */}
          <div className="card">
            <div className="badge badge-gold" style={{ marginBottom: '0.6rem' }}>
              <GraduationCap size={14} /> {lesson.note}
            </div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>{lesson.titleEn}</h2>
            <div className="bangla-text" style={{ fontSize: '1.05rem', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '1rem' }}>
              {lesson.titleBn}
            </div>

            <p className="bangla-text" style={{ fontSize: '1rem', marginBottom: '0.65rem' }}>{lesson.summaryBn}</p>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>{lesson.summaryEn}</p>

            {/* Letter / Example Cards */}
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Practice Cards</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '0.65rem', marginBottom: '1.5rem' }}>
              {lesson.letters.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.85rem 0.5rem',
                    borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface-alt)',
                    textAlign: 'center'
                  }}
                >
                  <div className="arabic-text" style={{ textAlign: 'center', fontSize: '1.85rem', color: 'var(--color-primary)' }}>
                    {item.ar}
                  </div>
                  <div className="bangla-text" style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: '0.25rem' }}>
                    {item.name}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Practice Quiz */}
            <div style={{ padding: '1.15rem', borderRadius: '12px', backgroundColor: 'var(--color-surface-alt)', border: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, marginBottom: '0.6rem' }}>
                <HelpCircle size={17} color="var(--color-primary)" /> Quick Practice Check
              </div>
              <p style={{ fontSize: '0.94rem', marginBottom: '0.75rem' }}>{lesson.quiz.question}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {lesson.quiz.options.map((opt, idx) => {
                  const isSelected = quizAnswer === idx;
                  const isCorrect = idx === lesson.quiz.answerIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizSubmit(idx)}
                      className="btn btn-outline"
                      style={{
                        justifyContent: 'flex-start',
                        borderColor: isSelected ? (isCorrect ? 'var(--color-success)' : 'var(--color-danger)') : undefined,
                        backgroundColor: isSelected ? (isCorrect ? 'rgba(5,150,105,0.12)' : 'rgba(220,38,38,0.1)') : undefined
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
