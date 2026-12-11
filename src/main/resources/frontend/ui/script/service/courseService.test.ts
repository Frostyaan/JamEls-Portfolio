import MockAdapter from 'axios-mock-adapter';
import { afterEach, describe, expect, it } from 'vitest';
import { httpClient } from './httpClient';
import { createCourse, getCourses } from './courseService';

const mock = new MockAdapter(httpClient);

afterEach(() => {
  mock.reset();
});

describe('course service', () => {
  it('loads courses from the API', async () => {
    mock.onGet('/api/courses').reply(200, [{ id: 1, name: 'Business English' }]);

    await expect(getCourses()).resolves.toEqual([{ id: 1, name: 'Business English' }]);
  });

  it('creates courses through the API', async () => {
    mock.onPost('/api/courses', { name: 'IELTS Prep' }).reply(200, { id: 2, name: 'IELTS Prep' });

    await expect(createCourse({ name: 'IELTS Prep' })).resolves.toEqual({ id: 2, name: 'IELTS Prep' });
  });
});
