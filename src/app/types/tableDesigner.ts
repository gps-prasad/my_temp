import * as Yup from 'yup';

export const columnFieldSchema = Yup.object().shape({
  columnLabel: Yup.string().required('Column Label is required').min(2, 'Must be at least 2 characters'),
  type: Yup.string().required('Type is required'),
  maxLength: Yup.number()
    .typeError('Max Length must be a number')
    .positive('Must be a positive number')
    .nullable(),
  defaultValue: Yup.string(),
  display: Yup.string().required('Display selection is required'),
  choices: Yup.array()
    .of(
      Yup.object().shape({
        label: Yup.string().required('Label is required'),
        value: Yup.string().required('Value is required'),
        isActive: Yup.boolean().required('isActive is required'),
      })
    )
    .when('type', {
      is: 'Choice',
      then: (schema) => schema.min(1, 'At least one choice is required'),
      otherwise: (schema) => schema.notRequired()
    }),
    minValue : Yup.number(),
    maxValue: Yup.number(),
    includeTime: Yup.boolean(),
    required: Yup.boolean()
});

export type ColumnFieldSchemaType = Yup.InferType<typeof columnFieldSchema>;