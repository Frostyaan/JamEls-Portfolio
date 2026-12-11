import { useCallback, useEffect, useState } from 'react';
import { getApplications } from '../service/applicationService';
import type { Application, LoadState } from '../types';
import { text } from '../resource/text';

export interface UseApplicationsResult {
  applications: Application[];
  state: LoadState;
  error: string | null;
  reload: () => Promise<void>;
}

export const useApplications = (): UseApplicationsResult => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [state, setState] = useState<LoadState>('idle');
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setState('loading');
    setError(null);

    try {
      setApplications(await getApplications());
      setState('success');
    } catch {
      setError(text.applications.unavailable);
      setState('error');
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { applications, state, error, reload };
};
