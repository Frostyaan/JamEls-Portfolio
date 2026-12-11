import { httpClient } from './httpClient';
import type { Application, ApplicationRequest } from '../types';

export const getApplications = async (): Promise<Application[]> => {
  const response = await httpClient.get<Application[]>('/api/applications');
  return response.data;
};

export const createApplication = async (application: ApplicationRequest): Promise<void> => {
  await httpClient.post('/api/applications', application);
};
