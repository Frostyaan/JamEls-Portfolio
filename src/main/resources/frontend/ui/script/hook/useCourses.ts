import { useCallback, useEffect, useState } from 'react';
import { getCourses } from '../service/courseService';
import type { Course, LoadState } from '../types';
import { text } from '../resource/text';

export interface UseCoursesResult {
  courses: Course[];
  state: LoadState;
  error: string | null;
  reload: () => Promise<void>;
}

export const useCourses = (): UseCoursesResult => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [state, setState] = useState<LoadState>('idle');
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setState('loading');
    setError(null);

    try {
      setCourses(await getCourses());
      setState('success');
    } catch {
      setError(text.courses.unavailable);
      setState('error');
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { courses, state, error, reload };
};
