import { describe, expect, it } from 'vitest';
import { formatCourseLabel, pluralize } from './format';

describe('format utilities', () => {
  it('formats course labels with id and name', () => {
    expect(formatCourseLabel({ id: 4, name: 'Speaking Club' })).toBe('#4 Speaking Club');
  });

  it('pluralizes singular and plural text', () => {
    expect(pluralize(1, 'course')).toBe('1 course');
    expect(pluralize(2, 'course')).toBe('2 courses');
    expect(pluralize(3, 'person', 'people')).toBe('3 people');
  });
});
