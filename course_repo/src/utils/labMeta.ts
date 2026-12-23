import type { Course, Lesson, Module } from '../types/course';

/**
 * True when a lesson includes an interactive lab, simulator, playground,
 * or animated step-by-step execution diagram.
 */
export function hasLessonLab(lesson: Lesson): boolean {
  if (lesson.blogDoc?.widget) return true;
  if (lesson.lab) return true;
  if (lesson.sqlLab) return true;
  if (lesson.transformerLab) return true;
  if (lesson.tokenizerPlayground) return true;
  if (lesson.preprocessingPlayground) return true;
  if (lesson.ragPlayground) return true;
  if (lesson.nodes.length > 0 && lesson.steps.length > 0) return true;
  return false;
}

export function countModuleLabs(mod: Module): number {
  return mod.lessons.reduce((sum, l) => sum + (hasLessonLab(l) ? 1 : 0), 0);
}

export function countCourseLabs(course: Course): number {
  return course.modules.reduce((sum, m) => sum + countModuleLabs(m), 0);
}
