'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

import {
  Container,
  Typography,
  FormControlLabel,
  Checkbox,
} from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
// Keep the existing formStyles if they contain general form styling
import formStyles from '@/app/styles/forms.module.css';
import { useToastContext } from '@/app/lib/contextProviders/toastContext';

// Import the new module-specific styles
import styles from './formbuilder12.module.css'

interface FormValues {
  name: string;
  label: string;
  value: string;
  placeholder: string;
  type: string;
  prefix: string;
  tableLabel: string;
  tableName: string;
  display_type: string;
  display_type_label: string;
  dictSysId: string;
  id: string;
  sysUpdatedDisplayValue: string;
  max_length: string;

  // Booleans
  read_only: boolean;
  existing: boolean;
  active: boolean;
  display: boolean;
  mandatory: boolean;
  user_dynamic_default: boolean;
}

const FormFieldValidationSchema = Yup.object({
  name: Yup.string()
    .required('Field name is required')
    .matches(/^[a-zA-Z_][a-zA-Z0-9_]*$/, 'Only letters, numbers, and underscores. Must not start with a number.'),
  label: Yup.string().required('Label is required'),
  value: Yup.string().optional(),
  placeholder: Yup.string().optional(),
  type: Yup.string().required('Type is required'),
  prefix: Yup.string().optional(),
  tableLabel: Yup.string().optional(),
  tableName: Yup.string().optional(),
  display_type: Yup.string().optional(),
  display_type_label: Yup.string().optional(),
  dictSysId: Yup.string().optional(),
  id: Yup.string().optional(),
  sysUpdatedDisplayValue: Yup.string().optional(),
  max_length: Yup.number().optional(),
  read_only: Yup.boolean().optional(),
  existing: Yup.boolean().optional(),
  active: Yup.boolean().optional(),
  display: Yup.boolean().optional(),
  mandatory: Yup.boolean().optional(),
  user_dynamic_default: Yup.boolean().optional(),
});

export function FormFieldDetailsForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(FormFieldValidationSchema),
    defaultValues: {
      name: '',
      label: '',
      value: '',
      placeholder: '',
      type: '',
      prefix: '',
      tableLabel: '',
      tableName: '',
      display_type: '',
      display_type_label: '',
      dictSysId: '',
      id: '',
      sysUpdatedDisplayValue: '',
      max_length: 255,
      read_only: false,
      existing: false,
      active: true,
      display: true,
      mandatory: false,
      user_dynamic_default: false,
    },
  });

  const { showError } = useToastContext();

  const onSubmit = (data: any) => {
    console.log(data);
  };

  const onError = () => {
    showError('Please fill out all required fields correctly.');
  };

  const renderTextField = (name: keyof FormValues, label: string, placeholder = '') => (
    <div className={`${formStyles.inputField} ${styles.inputFieldGridItem}`}>
      <CustomInputLabel>{label}</CustomInputLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <CustomTextField
            {...field}
            fullWidth
            placeholder={placeholder}
            error={!!errors[name as keyof typeof errors]}
            helperText={errors[name as keyof typeof errors]?.message}
          />
        )}
      />
    </div>
  );

  const renderCheckbox = (name: keyof FormValues, label: string) => (
    <div className={`${formStyles.inputField} ${styles.checkboxGridItem}`}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={<Checkbox {...field} checked={!!field.value} />}
            label={label}
          />
        )}
      />
    </div>
  );

  return (
    <Container className={`${styles.formContainerOverrides}`}>
      <Typography variant="h5" component="h5" className={styles.fieldDetailsFormTitle}>
        Form Field Details
      </Typography>

      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className={formStyles.form} // Keep the main form grid layout from formStyles
      >
        {renderTextField('name', 'Field Name', 'e.g. firstName')}
        {renderTextField('label', 'Label', 'e.g. First Name')}
        {renderTextField('value', 'Value')}
        {renderTextField('placeholder', 'Placeholder')}
        {renderTextField('type', 'Type')}
        {renderTextField('prefix', 'Prefix')}
        {renderTextField('tableLabel', 'Table Label')}
        {renderTextField('tableName', 'Table Name')}
        {renderTextField('display_type', 'Display Type')}
        {renderTextField('display_type_label', 'Display Type Label')}
        {renderTextField('dictSysId', 'Dictionary Sys ID')}
        {renderTextField('id', 'ID')}
        {renderTextField('sysUpdatedDisplayValue', 'System Updated Display Value')}
        {renderTextField('max_length', 'Max Length')}

        {/* Boolean Checkboxes */}
        <div className={styles.checkboxGrid}>
          {renderCheckbox('read_only', 'Read Only')}
          {renderCheckbox('existing', 'Existing')}
          {renderCheckbox('active', 'Active')}
          {renderCheckbox('display', 'Display')}
          {renderCheckbox('mandatory', 'Mandatory')}
          {renderCheckbox('user_dynamic_default', 'User Dynamic Default')}
        </div>
      </form>
    </Container>
  );
}