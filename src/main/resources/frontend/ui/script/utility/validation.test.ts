import { describe, expect, it } from 'vitest';
import {
  emptyApplicationForm,
  hasErrors,
  toApplicationRequest,
  validateApplicationForm
} from './validation';

describe('application form validation', () => {
  it('creates empty form values', () => {
    expect(emptyApplicationForm()).toEqual({
      name: '',
      surname: '',
      phone: '',
      courseId: ''
    });
  });

  it('returns field errors for invalid input', () => {
    const errors = validateApplicationForm({
      name: '',
      surname: '',
      phone: 'abc',
      courseId: '0'
    });

    expect(errors).toEqual({
      name: 'Name is required',
      surname: 'Surname is required',
      phone: 'Use digits, spaces, and an optional leading plus',
      courseId: 'Choose a course'
    });
    expect(hasErrors(errors)).toBe(true);
  });

  it('maps trimmed form values to the backend request', () => {
    const request = toApplicationRequest({
      name: ' Anna ',
      surname: ' Taylor ',
      phone: ' +36 20 123 ',
      courseId: '2'
    });

    expect(request).toEqual({
      name: 'Anna',
      surname: 'Taylor',
      phone: '+36 20 123',
      courseId: 2
    });
  });
});
