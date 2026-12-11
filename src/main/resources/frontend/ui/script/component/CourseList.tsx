import { RefreshCw } from 'lucide-react';
import type { Course, LoadState } from '../types';
import { formatCourseLabel } from '../utility/format';
import { StatusMessage } from './StatusMessage';
import { text } from '../resource/text';

interface CourseListProps {
  courses: Course[];
  state: LoadState;
  error: string | null;
  onReload: () => Promise<void>;
}

export const CourseList = ({ courses, state, error, onReload }: CourseListProps) => (
  <section className="course-list" aria-labelledby="courses-title">
    <div className="section-heading section-heading--split">
      <div>
        <p>{text.courses.eyebrow}</p>
        <h2 id="courses-title">{text.courses.title}</h2>
      </div>
      <button type="button" className="icon-button" onClick={() => void onReload()} aria-label={text.courses.refreshLabel}>
        <RefreshCw size={18} aria-hidden="true" />
      </button>
    </div>

    <StatusMessage state={state} error={error} loadingText={text.courses.loading} />

    <div className="course-list__grid">
      {courses.map((course) => (
        <article className="course-card" key={course.id}>
          <span>{formatCourseLabel(course)}</span>
          <h3>{course.name}</h3>
          <p>{text.courses.description}</p>
        </article>
      ))}
    </div>
  </section>
);
