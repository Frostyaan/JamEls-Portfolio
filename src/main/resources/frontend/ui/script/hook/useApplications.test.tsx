import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useApplications } from './useApplications';
import { getApplications } from '../service/applicationService';

vi.mock('../service/applicationService', () => ({
  getApplications: vi.fn()
}));

const getApplicationsMock = vi.mocked(getApplications);

describe('useApplications', () => {
  beforeEach(() => {
    getApplicationsMock.mockReset();
  });

  it('loads applications on mount', async () => {
    const application = {
      id: 1,
      name: 'Anna',
      surname: 'Taylor',
      phone: '+36 20 123',
      course: { id: 1, name: 'Speaking' }
    };
    getApplicationsMock.mockResolvedValue([application]);

    const { result } = renderHook(() => useApplications());

    await waitFor(() => expect(result.current.state).toBe('success'));
    expect(result.current.applications).toEqual([application]);
  });

  it('reports API errors', async () => {
    getApplicationsMock.mockRejectedValue(new Error('offline'));

    const { result } = renderHook(() => useApplications());

    await waitFor(() => expect(result.current.state).toBe('error'));
    expect(result.current.error).toBe('Applications could not be loaded.');
  });
});
