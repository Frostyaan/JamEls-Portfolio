import type { ApplicationFormValues, ApplicationRequest } from '../types';
import { text } from '../resource/text';

export type ApplicationFormErrors = Partial<Record<keyof ApplicationFormValues, string>>;

const phonePattern = /^\+?[0-9 ]+$/;

export const emptyApplicationForm = (): ApplicationFormValues => ({
  name: '',
  surname: '',
  phone: '',
  courseId: ''
});

export const validateApplicationForm = (values: ApplicationFormValues): ApplicationFormErrors => {
  const errors: ApplicationFormErrors = {};

  if (!values.name.trim()) {
    errors.name = text.form.validation.nameRequired;
  }

  if (!values.surname.trim()) {
    errors.surname = text.form.validation.surnameRequired;
  }

  if (!values.phone.trim()) {
    errors.phone = text.form.validation.phoneRequired;
  } else if (!phonePattern.test(values.phone.trim())) {
    errors.phone = text.form.validation.phoneInvalid;
  }

  if (!Number(values.courseId) || Number(values.courseId) <= 0) {
    errors.courseId = text.form.validation.courseRequired;
  }

  return errors;
};

export const hasErrors = (errors: ApplicationFormErrors): boolean => Object.keys(errors).length > 0;

export const toApplicationRequest = (values: ApplicationFormValues): ApplicationRequest => ({
  name: values.name.trim(),
  surname: values.surname.trim(),
  phone: values.phone.trim(),
  courseId: Number(values.courseId)
});
