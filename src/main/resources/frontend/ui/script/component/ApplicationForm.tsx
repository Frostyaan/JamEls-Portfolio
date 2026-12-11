import { Send } from 'lucide-react';
import type { FormEvent } from 'react';
import type { ApplicationFormValues, Course } from '../types';
import type { ApplicationFormErrors } from '../utility/validation';
import { text } from '../resource/text';

interface ApplicationFormProps {
  courses: Course[];
  values: ApplicationFormValues;
  errors: ApplicationFormErrors;
  message: string | null;
  isSubmitting: boolean;
  onUpdate: (field: keyof ApplicationFormValues, value: string) => void;
  onSubmit: () => Promise<void>;
}

export const ApplicationForm = ({
  courses,
  values,
  errors,
  message,
  isSubmitting,
  onUpdate,
  onSubmit
}: ApplicationFormProps) => {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSubmit();
  };

  return (
    <form className="application-form" onSubmit={submit} noValidate>
      <div className="section-heading">
        <Send size={20} aria-hidden="true" />
        <h2>{text.form.title}</h2>
      </div>

      <label htmlFor="application-name">
        <span>{text.form.name}</span>
        <input
          id="application-name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          value={values.name}
          onChange={(event) => onUpdate('name', event.target.value)}
          placeholder={text.form.namePlaceholder}
        />
        {errors.name && <small id="name-error">{errors.name}</small>}
      </label>

      <label htmlFor="application-surname">
        <span>{text.form.surname}</span>
        <input
          id="application-surname"
          aria-invalid={Boolean(errors.surname)}
          aria-describedby={errors.surname ? 'surname-error' : undefined}
          value={values.surname}
          onChange={(event) => onUpdate('surname', event.target.value)}
          placeholder={text.form.surnamePlaceholder}
        />
        {errors.surname && <small id="surname-error">{errors.surname}</small>}
      </label>

      <label htmlFor="application-phone">
        <span>{text.form.phone}</span>
        <input
          id="application-phone"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          value={values.phone}
          onChange={(event) => onUpdate('phone', event.target.value)}
          placeholder={text.form.phonePlaceholder}
        />
        {errors.phone && <small id="phone-error">{errors.phone}</small>}
      </label>

      <label htmlFor="application-course">
        <span>{text.form.course}</span>
        <select
          id="application-course"
          aria-invalid={Boolean(errors.courseId)}
          aria-describedby={errors.courseId ? 'course-error' : undefined}
          value={values.courseId}
          onChange={(event) => onUpdate('courseId', event.target.value)}
        >
          <option value="">{text.form.chooseCourse}</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
        {errors.courseId && <small id="course-error">{errors.courseId}</small>}
      </label>

      {message && <p className="form-message">{message}</p>}

      <button type="submit" disabled={isSubmitting || courses.length === 0}>
        <Send size={18} aria-hidden="true" />
        {isSubmitting ? text.form.sending : text.form.submit}
      </button>
    </form>
  );
};
