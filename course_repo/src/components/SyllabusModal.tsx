import { Award, BookOpen, Clock, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { countPlannedTopics } from '../data/courses/plannedSyllabus';
import type { Course } from '../types/course';

interface SyllabusModalProps {
  course: Course | null;
  onClose: () => void;
}

export function SyllabusModal({ course, onClose }: SyllabusModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery('');
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [course, onClose]);

  const groups = course?.plannedSyllabus ?? [];
  const totalTopics = countPlannedTopics(groups);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => {
        const titleMatch = g.title.toLowerCase().includes(q);
        const subtopics = titleMatch
          ? g.subtopics
          : g.subtopics.filter((t) => t.toLowerCase().includes(q));
        return subtopics.length > 0 ? { ...g, subtopics } : null;
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [groups, query]);

  if (!course) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div className="backup-dialog syllabus-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="backup-dialog__head">
          <div className="backup-dialog__title-wrap">
            <BookOpen size={16} color="var(--accent-ink)" aria-hidden="true" />
            <h2 id="syllabus-modal-title" className="backup-dialog__title">
              {course.title} — Syllabus
            </h2>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            aria-label="Close syllabus dialog"
          >
            <X size={14} />
          </button>
        </div>

        <div className="syllabus-meta-row">
          <span className={`module-badge tone-${course.tone}`}>Track {course.order}</span>
          <span className={`level-badge level-badge--${course.difficulty.toLowerCase()}`}>
            {course.difficulty === 'Final' && <Award size={10} aria-hidden="true" />}
            {course.difficulty}
          </span>
          <span
            className={`status-badge ${
              course.status === 'live' ? 'status-badge--live' : 'status-badge--soon'
            }`}
          >
            {course.status === 'live' ? `Live · ${course.version}` : (
              <>
                <Clock size={10} /> Coming Soon
              </>
            )}
          </span>
          <span className="syllabus-count">
            {groups.length} group{groups.length === 1 ? '' : 's'} · {totalTopics} subtopic
            {totalTopics === 1 ? '' : 's'}
          </span>
        </div>

        <p className="backup-dialog__desc" style={{ marginBottom: 12 }}>
          {course.status === 'live'
            ? 'Planned subtopics and deep-dive roadmap mapped into this live track.'
            : 'Complete planned curriculum roadmap for this track.'}
        </p>

        {totalTopics > 6 && (
          <div className="syllabus-search">
            <Search size={13} className="syllabus-search__icon" aria-hidden="true" />
            <input
              type="text"
              className="syllabus-search__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter subtopics (e.g. LoRA, HNSW, MCP, evals)..."
              aria-label="Filter syllabus subtopics"
            />
            {query && (
              <button
                type="button"
                className="syllabus-search__clear"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
              >
                <X size={12} />
              </button>
            )}
          </div>
        )}

        <div className="syllabus-scroll">
          {filteredGroups.length === 0 ? (
            <div className="syllabus-empty">No subtopics match &ldquo;{query}&rdquo;.</div>
          ) : (
            filteredGroups.map((group) => (
              <section key={group.id} className="syllabus-group">
                <div className="syllabus-group__head">
                  <h3 className="syllabus-group__title">{group.title}</h3>
                  <span className="syllabus-group__count">{group.subtopics.length}</span>
                </div>
                <div className="syllabus-chips">
                  {group.subtopics.map((topic) => (
                    <span key={`${group.id}-${topic}`} className="syllabus-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
