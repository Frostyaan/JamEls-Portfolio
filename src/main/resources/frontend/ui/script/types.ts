export interface Course {
  id: number;
  name: string;
}

export interface CourseInput {
  name: string;
}

export interface Application {
  id: number;
  name: string;
  surname: string;
  phone: string;
  course: Course;
}

export interface ApplicationRequest {
  name: string;
  surname: string;
  phone: string;
  courseId: number;
}

export interface ApplicationFormValues {
  name: string;
  surname: string;
  phone: string;
  courseId: string;
}

export type LoadState = 'idle' | 'loading' | 'success' | 'error';
