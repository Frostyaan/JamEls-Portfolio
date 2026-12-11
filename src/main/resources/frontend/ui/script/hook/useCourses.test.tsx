import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useCourses } from './useCourses';
import { getCourses } from '../service/courseService';

vi.mock('../service/courseService', () => ({
  getCourses: vi.fn()
}));

const getCoursesMock = vi.mocked(getCourses);

describe('useCourses', () => {
  beforeEach(() => {
    getCoursesMock.mockReset();
  });

  it('loads courses on mount', async () => {
    getCoursesMock.mockResolvedValue([{ id: 1, name: 'Conversation' }]);

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.state).toBe('success'));
    expect(result.current.courses).toEqual([{ id: 1, name: 'Conversation' }]);
  });

  it('stores an error when loading fails', async () => {
    getCoursesMock.mockRejectedValue(new Error('offline'));

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.state).toBe('error'));
    expect(result.current.error).toBe('Courses are not available right now.');
  });

  it('reloads courses on demand', async () => {
    getCoursesMock.mockResolvedValueOnce([]).mockResolvedValueOnce([{ id: 2, name: 'IELTS' }]);

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.state).toBe('success'));
    await act(async () => {
      await result.current.reload();
    });

    expect(result.current.courses).toEqual([{ id: 2, name: 'IELTS' }]);
  });
});
