import { ArrowRight, Award, Check } from 'lucide-react';
import type { Course } from '../types/course';
import { Footer } from './Footer';

interface CourseOverviewProps {
  course: Course;
  completedIds: string[];
  onBackToHub: () => void;
  onSelectLesson: (lessonId: string) => void;
}

export function CourseOverview({
  course,
  completedIds,
  onBackToHub,
  onSelectLesson,
}: CourseOverviewProps) {
  const doneSet = new Set(completedIds);
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const doneCount = allLessons.filter((l) => doneSet.has(l.id)).length;
  const firstIncomplete = allLessons.find((l) => !doneSet.has(l.id)) ?? allLessons[0];

  return (
    <main className="landing">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <button type="button" className="breadcrumb__link" onClick={onBackToHub}>
          All Courses
        </button>
        <span className="breadcrumb__sep" aria-hidden="true">/</span>
        <span className="breadcrumb__current" aria-current="page">
          {course.title}
        </span>
      </nav>

      <header style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <span className={`module-badge tone-${course.tone}`}>
            Track {course.order}
          </span>
          <span className={`level-badge level-badge--${course.difficulty.toLowerCase()}`}>
            {course.difficulty === 'Final' && <Award size={10} aria-hidden="true" />}
            {course.difficulty}
          </span>
          <span className="status-badge status-badge--live">Live · {course.version}</span>
          <span className="roadmap__meta">
            {doneCount}/{allLessons.length} completed
          </span>
        </div>

        <h1 className="hero__title" style={{ fontSize: 'clamp(34px, 4.4vw, 48px)', marginBottom: 12 }}>
          {course.title}
        </h1>
        <p className="hero__subtitle" style={{ marginBottom: 22 }}>
          {course.description}
        </p>

        <button
          type="button"
          className="btn-primary"
          onClick={() => firstIncomplete && onSelectLesson(firstIncomplete.id)}
        >
          {doneCount > 0 ? 'Continue Course' : 'Start Module 1'}
          <ArrowRight size={15} />
        </button>
      </header>

      <div className="module-grid">
        {course.modules.map((mod) => {
          const modDone = mod.lessons.filter((l) => doneSet.has(l.id)).length;
          return (
            <article key={mod.id} className="module-card">
              <div className="module-card__top">
                <span className={`module-badge tone-${mod.tone}`}>Module {mod.order}</span>
                <span className="module-card__count">
                  {modDone}/{mod.lessons.length} done
                </span>
              </div>

              <div>
                <h2 className="module-card__title">{mod.title}</h2>
                <p className="module-card__desc">{mod.description}</p>
              </div>

              <div className="module-card__lessons">
                {mod.lessons.map((lesson) => {
                  const isDone = doneSet.has(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className="module-lesson-btn"
                      onClick={() => onSelectLesson(lesson.id)}
                    >
                      <span className={`module-lesson-btn__check ${isDone ? 'is-done' : ''}`}>
                        {isDone ? <Check size={10} strokeWidth={3} /> : null}
                      </span>
                      <span>{lesson.shortTitle}</span>
                      <span className="module-lesson-btn__time">{lesson.duration}</span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
      <Footer />
    </main>
  );
}
