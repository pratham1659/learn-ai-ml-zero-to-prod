import { ArrowLeft, ArrowRight, Check, Lightbulb, PanelLeftOpen } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlogLessonView } from './components/blog/BlogLessonView';
import { CommandPalette } from './components/CommandPalette';
import { CourseOverview } from './components/CourseOverview';
import { Footer } from './components/Footer';
import { InteractiveDiagramPane } from './components/InteractiveDiagramPane';
import { LandingHero } from './components/LandingHero';
import { LessonPanel } from './components/LessonPanel';
import { PreprocessingPlaygroundStage } from './components/preprocessing/PreprocessingPlaygroundStage';
import { RagPlaygroundStage } from './components/rag/RagPlaygroundStage';
import { RobotLoader } from './components/RobotLoader';
import { Sidebar } from './components/Sidebar';
import { SqlStage } from './components/sql/SqlStage';
import { TokenizerPlaygroundStage } from './components/tokenizer/TokenizerPlaygroundStage';
import { TransformerStage } from './components/transformer/TransformerStage';
import { TopBar } from './components/TopBar';
import { ALL_COURSE_LESSONS, APP_VERSION, COURSES, LIVE_COURSES } from './data/courses';
import { useProgress } from './hooks/useProgress';
import { RagPlaygroundProvider } from './hooks/useRagPlayground';
import { TokenizerPlaygroundProvider } from './hooks/useTokenizerPlayground';

export function App() {
  const {
    completedIds,
    completedSubtopics,
    lastLessonId,
    quizAnswers,
    openDetails,
    setLastLessonId,
    markComplete,
    toggleComplete,
    toggleManyComplete,
    toggleSubtopic,
    toggleManySubtopics,
    recordQuizAnswer,
    setDetailOpen,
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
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

  const sqlLab = lesson.sqlLab;
  const transformerLab = lesson.transformerLab;
  const ragPlayground = lesson.ragPlayground;
  const tokenizerPlayground = lesson.tokenizerPlayground;
  const preprocessingPlayground = lesson.preprocessingPlayground;
  const blogDoc = lesson.blogDoc;
  const totalSteps = sqlLab
    ? sqlLab.steps.length
    : transformerLab
      ? transformerLab.steps.length
      : lesson.steps.length;
  const clampedStepIdx = Math.min(stepIndex, Math.max(0, totalSteps - 1));
  const currentStep =
    lesson.steps.length > 0 ? lesson.steps[Math.min(stepIndex, lesson.steps.length - 1)] : undefined;
  const currentSqlStep = sqlLab ? sqlLab.steps[clampedStepIdx] : null;
  const currentTransformerStep = transformerLab ? transformerLab.steps[clampedStepIdx] : null;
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

  useEffect(() => {
    if (!isPlaying || mode !== 'lesson') return;
    if (stepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIndex((s) => Math.min(totalSteps - 1, s + 1));
    }, 4200);
    return () => window.clearTimeout(id);
  }, [isPlaying, mode, stepIndex, totalSteps]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (mode !== 'lesson' || searchOpen || ragPlayground || tokenizerPlayground || preprocessingPlayground || blogDoc) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        setStepIndex((s) => Math.min(totalSteps - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        setStepIndex((s) => Math.max(0, s - 1));
      } else if (e.key === ' ') {
        e.preventDefault();
        if (stepIndex >= totalSteps - 1) {
          setStepIndex(0);
          setIsPlaying(true);
        } else {
          setIsPlaying((p) => !p);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, searchOpen, ragPlayground, tokenizerPlayground, preprocessingPlayground, blogDoc, totalSteps, stepIndex]);

  // Double-click / double-tap outside the sidebar toggles it open or collapsed
  useEffect(() => {
    if (mode !== 'lesson' || searchOpen) return;

    const shouldIgnore = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el?.closest) return true;
      return Boolean(
        el.closest(
          '.sidebar, .topbar, .wsq-canvas, .wsq-dock, .cmd-overlay, .backup-dialog, button, a, summary, input, textarea, select, pre, code'
        )
      );
    };

    const onDblClick = (e: MouseEvent) => {
      if (window.innerWidth <= 900 || shouldIgnore(e.target)) return;
      setSidebarCollapsed((prev) => !prev);
    };

    let lastTap = 0;
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length > 0 || shouldIgnore(e.target)) return;
      const now = Date.now();
      if (now - lastTap > 0 && now - lastTap < 300) {
        if (window.innerWidth <= 900) setSidebarOpen((prev) => !prev);
        else setSidebarCollapsed((prev) => !prev);
        lastTap = 0;
      } else {
        lastTap = now;
      }
    };

    window.addEventListener('dblclick', onDblClick);
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('dblclick', onDblClick);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [mode, searchOpen]);

  const goHub = () => {
    flashLoader('Back to All Courses...', 360);
    setIsPlaying(false);
    setMode('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RagPlaygroundProvider>
    <TokenizerPlaygroundProvider>
    <div className="app-shell">
      <TopBar
        mode={mode}
        activeCourseTitle={mode === 'lesson' ? lessonCourse.shortTitle : selectedCourse.shortTitle}
        activeModuleTitle={mode === 'lesson' ? activeModule.shortTitle : undefined}
        activeLessonTitle={mode === 'lesson' ? lesson.shortTitle : undefined}
        completedCount={completedIds.length}
        totalCount={ALL_COURSE_LESSONS.length}
        theme={theme}
        hideMobileMenu={Boolean(sqlLab)}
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
          completedSubtopics={completedSubtopics}
          onSelectLesson={selectLesson}
          onToggleLesson={toggleComplete}
          onToggleModule={toggleManyComplete}
          onToggleSubtopic={toggleSubtopic}
          onToggleSubtopicGroup={toggleManySubtopics}
        />
      )}

      {mode === 'lesson' && (
        <div className={`workbench ${sidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}>
          <Sidebar
            course={lessonCourse}
            activeLessonId={lesson.id}
            completedIds={completedIds}
            open={sidebarOpen}
            collapsed={sidebarCollapsed}
            onSelectLesson={selectLesson}
            onToggleLesson={toggleComplete}
            onToggleModule={toggleManyComplete}
            onCollapseDesktop={() => setSidebarCollapsed(true)}
            onCloseMobile={() => setSidebarOpen(false)}
          />

          {sidebarCollapsed && (
            <button
              type="button"
              className={`collapsed-pill collapsed-pill--floating ${!sqlLab ? 'collapsed-pill--icon-only' : ''}`}
              onClick={() => setSidebarCollapsed(false)}
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <span className="collapsed-pill__icon" aria-hidden="true">
                <PanelLeftOpen size={sqlLab ? 13 : 15} />
              </span>
              {sqlLab && (
                <>
                  <span className="collapsed-pill__num">
                    {String(activeModule.order).padStart(2, '0')}
                  </span>
                  <span className="collapsed-pill__mod">{activeModule.shortTitle}</span>
                  <span className="collapsed-pill__sep" aria-hidden="true">›</span>
                  <span className="collapsed-pill__lesson">{lesson.shortTitle}</span>
                </>
              )}
            </button>
          )}

          <main className={`lesson-main ${sqlLab ? 'is-sql-full' : ''} ${ragPlayground || tokenizerPlayground || preprocessingPlayground ? 'is-rag-wide' : ''} ${blogDoc ? 'is-blog-wide' : ''} ${sidebarCollapsed ? 'has-collapsed-pill' : ''}`}>
            {!sqlLab && !blogDoc && (
              <>
                <header className={`lesson-header ${lessonCourse.id === 'generative-ai' ? 'is-blog-type' : ''}`}>
                  <div className="lesson-meta">
                    <span className={`module-badge tone-${activeModule.tone}`}>
                      {lessonCourse.shortTitle} · M{activeModule.order}
                    </span>
                    <span>
                      Lesson {idxInCourse + 1} of {courseLessons.length}
                    </span>
                    <span>·</span>
                    <span>{lesson.duration}</span>
                  </div>
                  <h1 className="lesson-title">{lesson.title}</h1>
                  <p className="lesson-tagline">{lesson.tagline}</p>
                </header>

                {lesson.introNotes ? (
                  <div className="analogy-strip intro-notes-strip">
                    <Lightbulb size={18} className="analogy-strip__icon" />
                    <div className="intro-notes__body">
                      <div className="analogy-strip__label">{lesson.introNotes.title}</div>
                      <p className="intro-notes__subtitle">{lesson.introNotes.subtitle}</p>
                      <ul className="intro-notes__list">
                        {lesson.introNotes.bullets.map((b) => (
                          <li key={b.label} className="intro-notes__item">
                            <strong>{b.label}:</strong> {b.body}
                          </li>
                        ))}
                      </ul>
                      {lesson.introNotes.note && (
                        <blockquote className="intro-notes__note">{lesson.introNotes.note}</blockquote>
                      )}
                    </div>
                  </div>
                ) : lessonCourse.id !== 'generative-ai' ? (
                  <div className="analogy-strip">
                    <Lightbulb size={18} className="analogy-strip__icon" />
                    <div>
                      <div className="analogy-strip__label">Analogy · {lesson.analogy.title}</div>
                      <p className="analogy-strip__text">{lesson.analogy.body}</p>
                    </div>
                  </div>
                ) : null}
              </>
            )}

            {sqlLab && currentSqlStep ? (
              <SqlStage
                moduleOrder={activeModule.order}
                moduleTitle={activeModule.shortTitle}
                lessonTitle={lesson.shortTitle}
                sqlLab={sqlLab}
                step={currentSqlStep}
                stepIndex={clampedStepIdx}
                totalSteps={totalSteps}
                isPlaying={isPlaying}
                hasPrevLesson={Boolean(prevLesson)}
                hasNextLesson={Boolean(nextLesson)}
                nextLessonTitle={nextLesson?.shortTitle}
                onPrevStep={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.max(0, s - 1));
                }}
                onNextStep={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.min(totalSteps - 1, s + 1));
                }}
                onJumpStep={(idx) => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
                onTogglePlay={() => setIsPlaying((p) => !p)}
                onResetSteps={() => {
                  setStepIndex(0);
                  setIsPlaying(true);
                }}
                onPrevLesson={() => prevLesson && selectLesson(prevLesson.id)}
                onNextLesson={() => {
                  markComplete(lesson.id);
                  if (nextLesson) selectLesson(nextLesson.id);
                }}
                onToggleSidebar={() => setSidebarOpen((o) => !o)}
              />
            ) : ragPlayground ? (
              <RagPlaygroundStage
                initialStep={ragPlayground.initialStep}
                lessonKey={lesson.id}
              />
            ) : tokenizerPlayground ? (
              <TokenizerPlaygroundStage
                initialTab={tokenizerPlayground.initialTab}
                lessonKey={lesson.id}
              />
            ) : preprocessingPlayground ? (
              <PreprocessingPlaygroundStage
                initialTab={preprocessingPlayground.initialTab}
                lessonKey={lesson.id}
              />
            ) : transformerLab && currentTransformerStep ? (
              <TransformerStage
                lessonKey={lesson.id}
                data={transformerLab}
                step={currentTransformerStep}
                stepIndex={clampedStepIdx}
                isPlaying={isPlaying}
                onPrev={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.max(0, s - 1));
                }}
                onNext={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.min(totalSteps - 1, s + 1));
                }}
                onJump={(idx) => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
                onTogglePlay={() => setIsPlaying((p) => !p)}
                onReset={() => {
                  setStepIndex(0);
                  setIsPlaying(true);
                }}
              />
            ) : blogDoc ? (
              <BlogLessonView
                lesson={lesson}
                courseShortTitle={lessonCourse.shortTitle}
                moduleOrder={activeModule.order}
                moduleTitle={activeModule.shortTitle}
                lessonIndex={idxInCourse}
                totalInCourse={courseLessons.length}
                openDetails={openDetails[lesson.id] ?? []}
                onToggleDetail={(key, open) => setDetailOpen(lesson.id, key, open)}
                onNavigateLesson={selectLesson}
              />
            ) : currentStep ? (
              <InteractiveDiagramPane
                lessonKey={lesson.id}
                nodes={lesson.nodes}
                edges={lesson.edges}
                steps={lesson.steps}
                step={currentStep}
                stepIndex={clampedStepIdx}
                viewBox={lesson.viewBox}
                isPlaying={isPlaying}
                onPrev={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.max(0, s - 1));
                }}
                onNext={() => {
                  setIsPlaying(false);
                  setStepIndex((s) => Math.min(totalSteps - 1, s + 1));
                }}
                onJump={(idx) => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
                onTogglePlay={() => setIsPlaying((p) => !p)}
                onReset={() => {
                  setStepIndex(0);
                  setIsPlaying(true);
                }}
              />
            ) : null}

            {sqlLab && (
              <div className="sql-below-fold">
                {lesson.introNotes ? (
                  <div className="analogy-strip intro-notes-strip">
                    <Lightbulb size={18} className="analogy-strip__icon" />
                    <div className="intro-notes__body">
                      <div className="analogy-strip__label">{lesson.introNotes.title}</div>
                      <p className="intro-notes__subtitle">{lesson.introNotes.subtitle}</p>
                      <ul className="intro-notes__list">
                        {lesson.introNotes.bullets.map((b) => (
                          <li key={b.label} className="intro-notes__item">
                            <strong>{b.label}:</strong> {b.body}
                          </li>
                        ))}
                      </ul>
                      {lesson.introNotes.note && (
                        <blockquote className="intro-notes__note">{lesson.introNotes.note}</blockquote>
                      )}
                    </div>
                  </div>
                ) : lessonCourse.id !== 'generative-ai' ? (
                  <div className="analogy-strip">
                    <Lightbulb size={18} className="analogy-strip__icon" />
                    <div>
                      <div className="analogy-strip__label">Analogy · {lesson.analogy.title}</div>
                      <p className="analogy-strip__text">{lesson.analogy.body}</p>
                    </div>
                  </div>
                ) : null}
                <LessonPanel
                  lesson={lesson}
                  courseShortTitle={lessonCourse.shortTitle}
                  isCompleted={isCompleted}
                  savedQuizAnswer={quizAnswers[lesson.id] ?? null}
                  onSelectQuizAnswer={(idx) => recordQuizAnswer(lesson.id, idx)}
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
              </div>
            )}

            {!sqlLab && (
              <>
                {!blogDoc && (
                  <LessonPanel
                    lesson={lesson}
                    courseShortTitle={lessonCourse.shortTitle}
                    isCompleted={isCompleted}
                    savedQuizAnswer={quizAnswers[lesson.id] ?? null}
                    onSelectQuizAnswer={(idx) => recordQuizAnswer(lesson.id, idx)}
                    onPassQuiz={() => markComplete(lesson.id)}
                  />
                )}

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
              </>
            )}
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
    </TokenizerPlaygroundProvider>
    </RagPlaygroundProvider>
  );
}
