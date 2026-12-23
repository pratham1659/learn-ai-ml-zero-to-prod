import { Archive, ArrowRight, Award, BookOpen, Check, Clock, FlaskConical, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { APP_VERSION } from '../data/courses';
import { countPlannedTopics } from '../data/courses/plannedSyllabus';
import { countCourseLabs } from '../utils/labMeta';
import type { ImportResult } from '../hooks/useProgress';
import type { Course, DiagramEdge, DiagramNode, DiagramStep } from '../types/course';
import { BackupDialog } from './BackupDialog';
import { DiagramStage } from './DiagramStage';
import { Footer } from './Footer';
import { SyllabusModal } from './SyllabusModal';

interface LandingHeroProps {
  courses: Course[];
  completedIds: string[];
  lastLessonId: string | null;
  onSelectCourse: (courseId: string) => void;
  onContinueLast: () => void;
  onExportProgress: () => void;
  onImportProgress: (jsonText: string) => ImportResult;
  onResetProgress: () => void;
}

const PREVIEW_NODES: DiagramNode[] = [
  { id: 'found', label: 'Core Eng', sublabel: 'Python · SQL · API', x: 86, y: 120, tone: 'sage', w: 124, h: 50 },
  { id: 'math', label: 'Math & Data', sublabel: 'Math live · 3 soon', x: 232, y: 58, tone: 'amber', w: 126, h: 48 },
  { id: 'gen', label: 'GenAI Stack', sublabel: 'Prompt · RAG · FT', x: 232, y: 182, tone: 'sky', w: 126, h: 48 },
  { id: 'ag', label: 'Agents & Ops', sublabel: 'LangGraph · Evals', x: 386, y: 120, tone: 'accent', w: 130, h: 50 },
  { id: 'fde', label: 'Ship FDE', sublabel: '6-Week Capstone', x: 522, y: 120, tone: 'lavender', w: 112, h: 50 },
];

const PREVIEW_EDGES: DiagramEdge[] = [
  { id: 'e1', from: 'found', to: 'math', curve: -10 },
  { id: 'e2', from: 'found', to: 'gen', curve: 10 },
  { id: 'e3', from: 'math', to: 'ag', curve: -8 },
  { id: 'e4', from: 'gen', to: 'ag', curve: 8 },
  { id: 'e5', from: 'ag', to: 'fde' },
];

const PREVIEW_STEPS: DiagramStep[] = [
  {
    title: 'Foundations are live (Tracks 1–5)',
    caption: 'Python & DSA, Time Complexity, SQL, FastAPI, Cloud & System Design.',
    activeNodes: ['found'],
    activeEdges: ['e1', 'e2'],
    packets: [
      { edgeId: 'e1', label: 'math' },
      { edgeId: 'e2', label: 'llm' },
    ],
    state: {},
  },
  {
    title: 'Math for AI/ML is live (Track 6)',
    caption: 'Seeing Theory probability visuals live — Data Science, ML & DL coming soon.',
    activeNodes: ['math'],
    visitedNodes: ['found'],
    activeEdges: ['e3'],
    packet: { edgeId: 'e3', label: 'stats' },
    state: {},
  },
  {
    title: 'Prompt, GenAI & Fine-Tuning (Tracks 10–12)',
    caption: 'Transformers, Tiktokenizer, RAG Playground, LoRA/QLoRA & vLLM.',
    activeNodes: ['gen'],
    visitedNodes: ['found'],
    activeEdges: ['e4'],
    packet: { edgeId: 'e4', label: 'RAG' },
    state: {},
  },
  {
    title: 'Agents & LLMOps live (Tracks 13–14)',
    caption: 'LangGraph StateGraph, MCP, evals, 4-layer guardrails & rollouts.',
    activeNodes: ['ag'],
    visitedNodes: ['found', 'math', 'gen'],
    activeEdges: ['e5'],
    packet: { edgeId: 'e5', label: 'ship' },
    state: {},
  },
  {
    title: 'Final FDE Track live (Track 15)',
    caption: '6-week AI Engineer capstone roadmap combining RAG, LangGraph, MCP & evals.',
    activeNodes: ['fde'],
    visitedNodes: ['found', 'math', 'gen', 'ag'],
    state: {},
  },
];

export function LandingHero({
  courses,
  completedIds,
  lastLessonId,
  onSelectCourse,
  onContinueLast,
  onExportProgress,
  onImportProgress,
  onResetProgress,
}: LandingHeroProps) {
  const [previewStep, setPreviewStep] = useState(0);
  const [backupOpen, setBackupOpen] = useState(false);
  const [syllabusCourse, setSyllabusCourse] = useState<Course | null>(null);
  const doneSet = new Set(completedIds);

  const liveCourses = courses.filter((c) => c.status === 'live');
  const totalLiveLessons = liveCourses.reduce(
    (sum, c) => sum + c.modules.reduce((mSum, m) => mSum + m.lessons.length, 0),
    0
  );
  const hasProgress = completedIds.length > 0 || Boolean(lastLessonId);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPreviewStep((s) => (s + 1) % PREVIEW_STEPS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const currentStep = PREVIEW_STEPS[previewStep];

  return (
    <main className="landing">
      <section className="hero">
        <div>
          <span className="hero__eyebrow">
            <Play size={11} /> Interactive Learning Hub · {APP_VERSION}
          </span>
          <h1 className="hero__title">
            Learn <em>AI/ML</em> through visual, interactive courses.
          </h1>
          <p className="hero__subtitle">
            Structured from Python &amp; DSA to production AI systems —{' '}
            <strong>{liveCourses.length} of {courses.length} tracks are live</strong> with
            visual guides, interactive widgets, and hands-on playgrounds.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => (hasProgress ? onContinueLast() : onSelectCourse('generative-ai'))}
            >
              {hasProgress ? 'Continue Learning' : 'Start Generative AI'}
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="btn-secondary"
              style={{ height: 42 }}
              onClick={() => setBackupOpen(true)}
              title="Export or import progress backup"
            >
              <Archive size={14} /> Backup
            </button>
          </div>

          <div className="hero__stats">
            <span>
              <strong>{courses.length}</strong> total tracks
            </span>
            <span>
              <strong>{liveCourses.length}</strong> live now
            </span>
            <span>
              <strong>{totalLiveLessons}</strong> interactive lessons
            </span>
            <span>
              <strong>{completedIds.length}</strong> completed
            </span>
          </div>
        </div>

        <div className="hero-preview" aria-label="Learn AI/ML course roadmap preview">
          <div className="hero-preview__bar">
            <div className="hero-preview__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span>roadmap · {APP_VERSION}</span>
          </div>
          <div className="hero-preview__stage">
            <DiagramStage
              nodes={PREVIEW_NODES}
              edges={PREVIEW_EDGES}
              step={currentStep}
              stepIndex={previewStep}
              viewBox={[604, 240]}
              compact
            />
          </div>
          <div className="hero-preview__caption">
            <span>
              <strong>0{previewStep + 1}</strong> · {currentStep.title}
            </span>
            <span style={{ color: 'var(--accent-ink)' }}>{APP_VERSION}</span>
          </div>
        </div>
      </section>

      <section id="courses">
        <div className="roadmap__head">
          <div>
            <h2 className="roadmap__title">All Courses</h2>
          </div>
          <span className="roadmap__meta">
            {liveCourses.length} Live · {courses.length - liveCourses.length} Coming Soon
          </span>
        </div>

        <div className="module-grid">
          {courses.map((course) => {
            const isLive = course.status === 'live';
            const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
            const doneCount = course.modules.reduce(
              (s, m) => s + m.lessons.filter((l) => doneSet.has(l.id)).length,
              0
            );
            const pct = lessonCount > 0 ? Math.round((doneCount / lessonCount) * 100) : 0;
            const labCount = isLive ? countCourseLabs(course) : 0;

            return (
              <article
                key={course.id}
                className={`module-card ${isLive ? 'course-card--live' : 'course-card--soon'} ${
                  labCount > 0 ? 'has-lab-strip' : ''
                }`}
              >
                <div className="module-card__top">
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span className={`module-badge tone-${course.tone}`}>
                      Track {course.order}
                    </span>
                    <span className={`level-badge level-badge--${course.difficulty.toLowerCase()}`}>
                      {course.difficulty === 'Final' && <Award size={10} aria-hidden="true" />}
                      {course.difficulty}
                    </span>
                    {labCount > 0 && (
                      <span className="lab-badge" title={`Contains ${labCount} interactive labs`}>
                        <FlaskConical size={10} aria-hidden="true" />
                        {labCount} {labCount === 1 ? 'Lab' : 'Labs'}
                      </span>
                    )}
                  </div>
                  {isLive ? (
                    <span className="status-badge status-badge--live">Live · {course.version}</span>
                  ) : (
                    <span className="status-badge status-badge--soon">
                      <Clock size={10} /> Coming Soon
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="module-card__title">{course.title}</h3>
                  <p className="module-card__desc">{course.description}</p>
                </div>

                {isLive ? (
                  <>
                    <div className="course-sections">
                      {course.modules.slice(0, 4).map((m) => (
                        <span key={m.id} className="section-chip">
                          {m.shortTitle}
                        </span>
                      ))}
                      {course.modules.length > 4 && (
                        <span className="section-chip">+{course.modules.length - 4} more</span>
                      )}
                    </div>

                    <div className="course-card__footer">
                      <div className="course-progress">
                        <div className="progress-chip__bar" style={{ width: '100%' }}>
                          <div className="progress-chip__fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span>
                          {doneCount}/{lessonCount} lessons · {course.modules.length} modules
                        </span>
                      </div>
                      <div className="course-card__btns">
                        {countPlannedTopics(course.plannedSyllabus) > 0 && (
                          <button
                            type="button"
                            className="btn-secondary syllabus-trigger-btn"
                            onClick={() => setSyllabusCourse(course)}
                            title="View planned subtopics roadmap"
                          >
                            <BookOpen size={12} />
                            {countPlannedTopics(course.plannedSyllabus)}
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-primary"
                          style={{ height: 34, padding: '0 14px', fontSize: 12.5 }}
                          onClick={() => onSelectCourse(course.id)}
                        >
                          {doneCount > 0 ? 'Resume' : 'Enter'}
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="course-sections">
                      {(course.plannedSections ?? []).map((sec) => (
                        <span key={sec} className="section-chip section-chip--muted">
                          {sec}
                        </span>
                      ))}
                    </div>

                    <div className="course-card__footer">
                      {countPlannedTopics(course.plannedSyllabus) > 0 ? (
                        <>
                          <span className="roadmap__meta">
                            {countPlannedTopics(course.plannedSyllabus)} planned subtopics
                          </span>
                          <button
                            type="button"
                            className="btn-secondary syllabus-open-btn"
                            onClick={() => setSyllabusCourse(course)}
                          >
                            <BookOpen size={12} /> View syllabus
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="roadmap__meta">Planned for future release</span>
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ height: 32, padding: '0 12px', fontSize: 12 }}
                            disabled
                          >
                            <Check size={12} style={{ opacity: 0.4 }} /> Soon
                          </button>
                        </>
                      )}
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <Footer />

      <BackupDialog
        open={backupOpen}
        completedCount={completedIds.length}
        onClose={() => setBackupOpen(false)}
        onExport={onExportProgress}
        onImport={onImportProgress}
        onReset={onResetProgress}
      />

      <SyllabusModal course={syllabusCourse} onClose={() => setSyllabusCourse(null)} />
    </main>
  );
}
