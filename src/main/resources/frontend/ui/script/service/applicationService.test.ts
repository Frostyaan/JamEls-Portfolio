import MockAdapter from 'axios-mock-adapter';
import { afterEach, describe, expect, it } from 'vitest';
import { httpClient } from './httpClient';
import { createApplication, getApplications } from './applicationService';

const mock = new MockAdapter(httpClient);

afterEach(() => {
  mock.reset();
});

describe('application service', () => {
  it('loads applications from the API', async () => {
    const applications = [
      {
        id: 1,
        name: 'Anna',
        surname: 'Taylor',
        phone: '+36 20 123',
        course: { id: 1, name: 'Speaking Club' }
      }
    ];
    mock.onGet('/api/applications').reply(200, applications);

    await expect(getApplications()).resolves.toEqual(applications);
  });

  it('creates applications through the API', async () => {
    const request = { name: 'Anna', surname: 'Taylor', phone: '+36 20 123', courseId: 1 };
    mock.onPost('/api/applications', request).reply(204);

    await expect(createApplication(request)).resolves.toBeUndefined();
  });
});
