import { httpClient } from './httpClient';
import type { Course, CourseInput } from '../types';

export const getCourses = async (): Promise<Course[]> => {
  const response = await httpClient.get<Course[]>('/api/courses');
  return response.data;
};

export const createCourse = async (course: CourseInput): Promise<Course> => {
  const response = await httpClient.post<Course>('/api/courses', course);
  return response.data;
};
