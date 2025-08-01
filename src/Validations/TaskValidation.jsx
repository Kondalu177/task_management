import * as Yup from 'yup';

export const taskValidationSchema = Yup.object().shape({
  Title: Yup.string().required('Task title is required'),
  Start_date: Yup.string().required('Start date is required'),
  Last_date: Yup.string().required('Last date is required'),
  categories: Yup.string().required('Category is required'),
  Progress: Yup.string().required('Progress is required'),
  Priority: Yup.string().required('Priority is required'),
  Description: Yup.string().required('Description is required'),
});
