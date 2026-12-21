import type { PlannedSectionGroup } from '../../types/course';

/**
 * Planned subtopic syllabus for remaining coming-soon tracks (none pending on live tracks).
 * All AI Engineering Basics & GenAI/Agent/LLMOps roadmap items are now implemented live.
 */
export const PLANNED_SYLLABUS_BY_COURSE: Record<string, PlannedSectionGroup[]> = {};

export function countPlannedTopics(groups?: PlannedSectionGroup[]): number {
  if (!groups || groups.length === 0) return 0;
  return groups.reduce((sum, g) => sum + g.subtopics.length, 0);
}
