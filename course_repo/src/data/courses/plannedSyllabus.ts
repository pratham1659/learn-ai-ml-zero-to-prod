import type { PlannedSectionGroup } from '../../types/course';

/**
 * Planned subtopic syllabus for coming-soon tracks only.
 * Completed live tracks (2, 5, 10, 11, 12, 13, 14) have all planned subtopics implemented
 * directly as interactive lessons/visual blog pages and are intentionally omitted here.
 */
export const PLANNED_SYLLABUS_BY_COURSE: Record<string, PlannedSectionGroup[]> = {
  'python-dsa': [
    {
      id: 'py-ai-basics',
      title: 'AI Engineering Basics',
      subtopics: ['Python Async', 'Git'],
    },
  ],
  fastapi: [
    {
      id: 'fastapi-ai-basics',
      title: 'AI Engineering Basics',
      subtopics: ['FastAPI', 'REST APIs'],
    },
  ],
  'cloud-containers': [
    {
      id: 'cloud-ai-basics',
      title: 'AI Engineering Basics',
      subtopics: ['Docker', 'Redis / Celery Queues', 'AWS / GCP Basics'],
    },
  ],
};

export function countPlannedTopics(groups?: PlannedSectionGroup[]): number {
  if (!groups || groups.length === 0) return 0;
  return groups.reduce((sum, g) => sum + g.subtopics.length, 0);
}
