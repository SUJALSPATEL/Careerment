import * as yup from 'yup'

export const applicationValidationSchema = yup.object().shape({
  applicantName: yup
    .string()
    .required('Applicant name is required')
    .min(2, 'Name must be at least 2 characters'),
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
  notes: yup
    .string()
    .max(500, 'Notes must be 500 characters or less'),
})
