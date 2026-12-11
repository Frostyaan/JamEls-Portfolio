import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useApplicationForm } from './useApplicationForm';
import { createApplication } from '../service/applicationService';

vi.mock('../service/applicationService', () => ({
  createApplication: vi.fn()
}));

const createApplicationMock = vi.mocked(createApplication);
const courses = [{ id: 1, name: 'Speaking Club' }];

describe('useApplicationForm', () => {
  beforeEach(() => {
    createApplicationMock.mockReset();
  });

  it('validates before submitting', async () => {
    const { result } = renderHook(() => useApplicationForm(courses));

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.state).toBe('error');
    expect(result.current.errors.name).toBe('Name is required');
    expect(createApplicationMock).not.toHaveBeenCalled();
  });

  it('submits valid application values', async () => {
    createApplicationMock.mockResolvedValue(undefined);
    const { result } = renderHook(() => useApplicationForm(courses));

    act(() => {
      result.current.updateField('name', 'Anna');
      result.current.updateField('surname', 'Taylor');
      result.current.updateField('phone', '+36 20 123');
      result.current.updateField('courseId', '1');
    });

    await act(async () => {
      await expect(result.current.submit()).resolves.toBe(true);
    });

    expect(createApplicationMock).toHaveBeenCalledWith({
      name: 'Anna',
      surname: 'Taylor',
      phone: '+36 20 123',
      courseId: 1
    });
    expect(result.current.state).toBe('success');
    expect(result.current.message).toBe('Your application was sent.');
  });

  it('reports submission failures', async () => {
    createApplicationMock.mockRejectedValue(new Error('offline'));
    const { result } = renderHook(() => useApplicationForm(courses));

    act(() => {
      result.current.updateField('name', 'Anna');
      result.current.updateField('surname', 'Taylor');
      result.current.updateField('phone', '+36 20 123');
      result.current.updateField('courseId', '1');
    });

    await act(async () => {
      await expect(result.current.submit()).resolves.toBe(false);
    });

    expect(result.current.state).toBe('error');
    expect(result.current.message).toBe('Application could not be sent.');
  });
});
