import { ArrowLeft, ArrowRight, Check, Lightbulb, Play } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { CourseOverview } from './components/CourseOverview';
import { DiagramStage } from './components/DiagramStage';
import { Footer } from './components/Footer';
import { LandingHero } from './components/LandingHero';
import { LessonPanel } from './components/LessonPanel';
import { RobotLoader } from './components/RobotLoader';
import { Sidebar } from './components/Sidebar';
import { StateInspector } from './components/StateInspector';
import { StepControls } from './components/StepControls';
import { TopBar } from './components/TopBar';
import { ALL_COURSE_LESSONS, APP_VERSION, COURSES, LIVE_COURSES } from './data/courses';
import { useProgress } from './hooks/useProgress';

export function App() {
  const {
    completedIds,
    lastLessonId,
    setLastLessonId,
    markComplete,
    toggleComplete,
    exportProgress,
    importProgress,
    resetProgress,
    theme,
    toggleTheme,
  } = useProgress();

  const validLessonIds = useMemo(
    () => new Set(ALL_COURSE_LESSONS.map((x) => x.lesson.id)),
    []
  );

  const [mode, setMode] = useState<'hub' | 'course' | 'lesson'>('hub');
  const [activeCourseId, setActiveCourseId] = useState<string>(LIVE_COURSES[0].id);
  const [activeLessonId, setActiveLessonId] = useState<string>(
    () => lastLessonId ?? ALL_COURSE_LESSONS[0].lesson.id
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState<{ visible: boolean; label: string }>({
    visible: true,
    label: 'Warming up Learn AI/ML...',
  });
  const loaderTimerRef = useRef<number | null>(null);

  const flashLoader = useCallback((label: string, ms = 420) => {
    if (loaderTimerRef.current) window.clearTimeout(loaderTimerRef.current);
    setLoading({ visible: true, label });
    loaderTimerRef.current = window.setTimeout(() => {
      setLoading((prev) => ({ ...prev, visible: false }));
    }, ms);
  }, []);

  useEffect(() => {
    loaderTimerRef.current = window.setTimeout(() => {
      setLoading((prev) => ({ ...prev, visible: false }));
    }, 580);
    return () => {
      if (loaderTimerRef.current) window.clearTimeout(loaderTimerRef.current);
    };
  }, []);

  const flatIndex = useMemo(() => {
    const found = ALL_COURSE_LESSONS.findIndex((x) => x.lesson.id === activeLessonId);
    return found >= 0 ? found : 0;
  }, [activeLessonId]);

  const currentEntry = ALL_COURSE_LESSONS[flatIndex];
  const { lesson, module: activeModule, course: lessonCourse } = currentEntry;

  const selectedCourse = useMemo(
    () => LIVE_COURSES.find((c) => c.id === activeCourseId) ?? lessonCourse,
    [activeCourseId, lessonCourse]
  );

  // Prev/Next stay scoped inside the active course
  const courseLessons = useMemo(
    () => lessonCourse.modules.flatMap((m) => m.lessons),
    [lessonCourse]
  );
  const idxInCourse = courseLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = idxInCourse > 0 ? courseLessons[idxInCourse - 1] : null;
  const nextLesson =
    idxInCourse >= 0 && idxInCourse < courseLessons.length - 1
      ? courseLessons[idxInCourse + 1]
      : null;

  const currentStep = lesson.steps[Math.min(stepIndex, lesson.steps.length - 1)];
  const isCompleted = completedIds.includes(lesson.id);

  const selectLesson = useCallback(
    (lessonId: string) => {
      const entry = ALL_COURSE_LESSONS.find((x) => x.lesson.id === lessonId) ?? ALL_COURSE_LESSONS[0];
      flashLoader(`Opening ${entry.lesson.shortTitle}...`, 380);
      setActiveCourseId(entry.course.id);
      setActiveLessonId(entry.lesson.id);
      setLastLessonId(entry.lesson.id);
      setStepIndex(0);
      setIsPlaying(false);
      setMode('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLessonId, flashLoader]
  );

  const openCourse = useCallback(
    (courseId: string) => {
      const target = LIVE_COURSES.find((c) => c.id === courseId);
      if (!target) return;
      flashLoader(`Loading ${target.title}...`, 420);
      setActiveCourseId(target.id);
      setIsPlaying(false);
      setMode('course');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [flashLoader]
  );

  const switchCourseInSidebar = useCallback(
    (courseId: string) => {
      const target = LIVE_COURSES.find((c) => c.id === courseId);
      if (!target) return;
      const firstLesson = target.modules[0]?.lessons[0];
      if (firstLesson) selectLesson(firstLesson.id);
    },
    [selectLesson]
  );

  useEffect(() => {
    if (!isPlaying || mode !== 'lesson') return;
    if (stepIndex >= lesson.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIndex((s) => Math.min(lesson.steps.length - 1, s + 1));
    }, 2200);
    return () => window.clearTimeout(id);
  }, [isPlaying, mode, stepIndex, lesson.steps.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (mode !== 'lesson' || searchOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        setStepIndex((s) => Math.min(lesson.steps.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        setStepIndex((s) => Math.max(0, s - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        if (stepIndex >= lesson.steps.length - 1) {
          setStepIndex(0);
          setIsPlaying(true);
        } else {
          setIsPlaying((p) => !p);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, searchOpen, lesson.steps.length, stepIndex]);

  const goHub = () => {
    flashLoader('Back to All Courses...', 360);
    setIsPlaying(false);
    setMode('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <TopBar
        mode={mode}
        activeCourseTitle={mode === 'lesson' ? lessonCourse.shortTitle : selectedCourse.shortTitle}
        activeModuleTitle={mode === 'lesson' ? activeModule.shortTitle : undefined}
        completedCount={completedIds.length}
        totalCount={ALL_COURSE_LESSONS.length}
        theme={theme}
        onGoHome={goHub}
        onGoCourse={() => openCourse(lessonCourse.id)}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleTheme={toggleTheme}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
      />

      {mode === 'hub' && (
        <LandingHero
          courses={COURSES}
          completedIds={completedIds}
          lastLessonId={lastLessonId}
          onSelectCourse={openCourse}
          onContinueLast={() => selectLesson(lastLessonId ?? ALL_COURSE_LESSONS[0].lesson.id)}
          onExportProgress={() => exportProgress(APP_VERSION)}
          onImportProgress={(text) => importProgress(text, validLessonIds)}
          onResetProgress={resetProgress}
        />
      )}

      {mode === 'course' && (
        <CourseOverview
          course={selectedCourse}
          completedIds={completedIds}
          onBackToHub={goHub}
          onSelectLesson={selectLesson}
        />
      )}

      {mode === 'lesson' && (
        <div className="workbench">
          <Sidebar
            course={lessonCourse}
            liveCourses={LIVE_COURSES}
            activeLessonId={lesson.id}
            completedIds={completedIds}
            open={sidebarOpen}
            onSelectLesson={selectLesson}
            onSwitchCourse={switchCourseInSidebar}
            onGoHome={goHub}
            onCloseMobile={() => setSidebarOpen(false)}
          />

          <main className="lesson-main">
            <header className="lesson-header">
              <nav aria-label="Breadcrumb" className="breadcrumbs breadcrumbs--compact">
                <button type="button" className="breadcrumb__link" onClick={goHub}>
                  All Courses
                </button>
                <span className="breadcrumb__sep" aria-hidden="true">/</span>
                <button
                  type="button"
                  className="breadcrumb__link"
                  onClick={() => openCourse(lessonCourse.id)}
                >
                  {lessonCourse.title}
                </button>
                <span className="breadcrumb__sep" aria-hidden="true">/</span>
                <button
                  type="button"
                  className="breadcrumb__link"
                  onClick={() => openCourse(lessonCourse.id)}
                >
                  Module {activeModule.order} · {activeModule.shortTitle}
                </button>
                <span className="breadcrumb__sep" aria-hidden="true">/</span>
                <span className="breadcrumb__current" aria-current="page">
                  {lesson.shortTitle}
                </span>
              </nav>
              <div className="lesson-meta">
                <span className={`module-badge tone-${activeModule.tone}`}>
                  {lessonCourse.shortTitle} · M{activeModule.order}
                </span>
                <span>
                  Lesson {idxInCourse + 1} of {courseLessons.length}
                </span>
                <span>·</span>
                <span>{lesson.duration}</span>
                {lesson.sourceRef && (
                  <>
                    <span>·</span>
                    <span title="Synced from your repository">{lesson.sourceRef.split('/').pop()}</span>
                  </>
                )}
              </div>
              <h1 className="lesson-title">{lesson.title}</h1>
              <p className="lesson-tagline">{lesson.tagline}</p>
            </header>

            <div className="analogy-strip">
              <Lightbulb size={18} className="analogy-strip__icon" />
              <div>
                <div className="analogy-strip__label">Analogy · {lesson.analogy.title}</div>
                <p className="analogy-strip__text">{lesson.analogy.body}</p>
              </div>
            </div>

            <section className="stage-card" aria-label="Interactive diagram">
              <div className="stage-card__top">
                <span className="stage-card__label">
                  <Play size={12} /> Interactive Walkthrough
                </span>
                {currentStep.badge && (
                  <span className="stage-card__badge">{currentStep.badge}</span>
                )}
              </div>

              <div className="stage-canvas">
                <DiagramStage
                  nodes={lesson.nodes}
                  edges={lesson.edges}
                  step={currentStep}
                  stepIndex={stepIndex}
                  viewBox={lesson.viewBox}
                />
              </div>

              <div className="step-narration">
                <div>
                  <div className="step-narration__head">
                    <span className="step-pill">
                      {stepIndex + 1}/{lesson.steps.length}
                    </span>
                    <h2 className="step-narration__title">{currentStep.title}</h2>
                  </div>
                  <p className="step-narration__body">{currentStep.caption}</p>
                </div>

                <StateInspector state={currentStep.state} changedKeys={currentStep.changedKeys} />
              </div>

              <StepControls
                current={stepIndex}
                total={lesson.steps.length}
                isPlaying={isPlaying}
                onPrev={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.max(0, s - 1));
                }}
                onNext={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.min(lesson.steps.length - 1, s + 1));
                }}
                onTogglePlay={() => setIsPlaying((p) => !p)}
                onJump={(idx) => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
                onReset={() => {
                  setStepIndex(0);
                  setIsPlaying(true);
                }}
              />
            </section>

            <LessonPanel
              lesson={lesson}
              isCompleted={isCompleted}
              onPassQuiz={() => markComplete(lesson.id)}
            />

            <footer className="lesson-footer">
              <button
                type="button"
                className={`done-toggle ${isCompleted ? 'is-done' : ''}`}
                onClick={() => toggleComplete(lesson.id)}
              >
                <Check size={15} />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>

              <div className="lesson-footer__nav">
                <button
                  type="button"
                  className="btn-secondary"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && selectLesson(prevLesson.id)}
                >
                  <ArrowLeft size={14} /> Previous
                </button>
                {nextLesson ? (
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ height: 36, fontSize: 13 }}
                    onClick={() => {
                      markComplete(lesson.id);
                      selectLesson(nextLesson.id);
                    }}
                  >
                    Next Lesson <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ height: 36, fontSize: 13 }}
                    onClick={() => {
                      markComplete(lesson.id);
                      openCourse(lessonCourse.id);
                    }}
                  >
                    Finish {lessonCourse.shortTitle} <Check size={14} />
                  </button>
                )}
              </div>
            </footer>
            <Footer />
          </main>
        </div>
      )}

      <CommandPalette
        open={searchOpen}
        courses={COURSES}
        completedIds={completedIds}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={selectLesson}
      />

      <RobotLoader visible={loading.visible} label={loading.label} />
    </div>
  );
}
