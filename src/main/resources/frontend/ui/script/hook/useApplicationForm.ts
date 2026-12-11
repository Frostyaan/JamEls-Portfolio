import { useState } from 'react';
import { createApplication } from '../service/applicationService';
import type { ApplicationFormValues, Course, LoadState } from '../types';
import {
  emptyApplicationForm,
  hasErrors,
  toApplicationRequest,
  validateApplicationForm,
  type ApplicationFormErrors
} from '../utility/validation';
import { text } from '../resource/text';

export interface UseApplicationFormResult {
  values: ApplicationFormValues;
  errors: ApplicationFormErrors;
  state: LoadState;
  message: string | null;
  updateField: (field: keyof ApplicationFormValues, value: string) => void;
  submit: () => Promise<boolean>;
}

export const useApplicationForm = (courses: Course[]): UseApplicationFormResult => {
  const [values, setValues] = useState<ApplicationFormValues>(emptyApplicationForm);
  const [errors, setErrors] = useState<ApplicationFormErrors>({});
  const [state, setState] = useState<LoadState>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const updateField = (field: keyof ApplicationFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setMessage(null);
  };

  const submit = async (): Promise<boolean> => {
    const nextErrors = validateApplicationForm(values);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setState('error');
      setMessage(text.form.feedback.invalid);
      return false;
    }

    setState('loading');
    setMessage(null);

    try {
      await createApplication(toApplicationRequest(values));
      setValues({
        ...emptyApplicationForm(),
        courseId: courses.length === 1 ? String(courses[0].id) : ''
      });
      setState('success');
      setMessage(text.form.feedback.success);
      return true;
    } catch {
      setState('error');
      setMessage(text.form.feedback.failure);
      return false;
    }
  };

  return { values, errors, state, message, updateField, submit };
};
