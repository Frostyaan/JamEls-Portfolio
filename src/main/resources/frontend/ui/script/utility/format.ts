import type { Course } from '../types';

export const formatCourseLabel = (course: Course): string => `#${course.id} ${course.name}`;

export const pluralize = (count: number, singular: string, plural = `${singular}s`): string =>
  `${count} ${count === 1 ? singular : plural}`;
