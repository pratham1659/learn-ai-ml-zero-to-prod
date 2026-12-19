import { BookOpen, Menu, Moon, Search, Sun } from 'lucide-react';
import type { Theme } from '../hooks/useProgress';

interface TopBarProps {
  mode: 'hub' | 'course' | 'lesson';
  activeCourseTitle?: string;
  activeModuleTitle?: string;
  activeLessonTitle?: string;
  completedCount: number;
  totalCount: number;
  theme: Theme;
  hideMobileMenu?: boolean;
  onGoHome: () => void;
  onGoCourse?: () => void;
  onOpenSearch: () => void;
  onToggleTheme: () => void;
  onToggleSidebar: () => void;
}

export function TopBar({
  mode,
  activeCourseTitle,
  activeModuleTitle,
  activeLessonTitle,
  completedCount,
  totalCount,
  theme,
  hideMobileMenu = false,
  onGoHome,
  onGoCourse,
  onOpenSearch,
  onToggleTheme,
  onToggleSidebar,
}: TopBarProps) {
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="topbar">
      {mode === 'lesson' && !hideMobileMenu && (
        <button
          type="button"
          className="btn-icon mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle course sidebar"
        >
          <Menu size={17} />
        </button>
      )}

      <button type="button" className="brand" onClick={onGoHome} aria-label="Learn AI/ML Home">
        <span className="brand__mark" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 7 L18 7 L12 19 Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="6" cy="7" r="3" fill="var(--accent)" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="18" cy="7" r="3" fill="var(--node-sage)" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="19" r="3" fill="var(--node-lavender)" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
        <span className="brand__title">Learn AI/ML</span>
      </button>

      {activeCourseTitle && mode !== 'hub' && (
        <nav aria-label="Breadcrumb" className="topbar__crumb">
          <span className="breadcrumb__sep" aria-hidden="true">/</span>
          <button type="button" className="breadcrumb__link" onClick={onGoHome}>
            Courses
          </button>
          <span className="breadcrumb__sep" aria-hidden="true">/</span>
          {mode === 'lesson' && onGoCourse ? (
            <button type="button" className="breadcrumb__link" onClick={onGoCourse}>
              {activeCourseTitle}
            </button>
          ) : (
            <span className="breadcrumb__current">{activeCourseTitle}</span>
          )}
          {mode === 'lesson' && activeModuleTitle && (
            <>
              <span className="breadcrumb__sep" aria-hidden="true">/</span>
              {onGoCourse ? (
                <button type="button" className="breadcrumb__link" onClick={onGoCourse}>
                  {activeModuleTitle}
                </button>
              ) : (
                <span>{activeModuleTitle}</span>
              )}
            </>
          )}
          {mode === 'lesson' && activeLessonTitle && (
            <>
              <span className="breadcrumb__sep" aria-hidden="true">/</span>
              <span className="breadcrumb__current" aria-current="page">
                {activeLessonTitle}
              </span>
            </>
          )}
        </nav>
      )}

      <div className="topbar__spacer" />

      <button
        type="button"
        className="search-trigger"
        onClick={onOpenSearch}
        aria-label="Search lessons"
      >
        <Search size={14} />
        <span className="search-trigger__label">Search all courses...</span>
        <span className="search-trigger__kbd">⌘K</span>
      </button>

      {mode !== 'hub' && (
        <button
          type="button"
          className="btn-secondary topbar__courses-btn"
          onClick={onGoHome}
          aria-label="All courses"
          title="All courses"
        >
          <BookOpen size={14} />
          <span className="topbar__courses-label">Courses</span>
        </button>
      )}

      <div className="progress-chip" title={`${completedCount} of ${totalCount} live lessons complete`}>
        <div className="progress-chip__bar" aria-hidden="true">
          <div className="progress-chip__fill" style={{ width: `${pct}%` }} />
        </div>
        <span>
          {completedCount}/{totalCount}
        </span>
      </div>

      <button
        type="button"
        className="btn-icon"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
      >
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </header>
  );
}
