'use client';

import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Container,
  FormControl,
  MenuItem,
  FormHelperText,
  Button,
  Typography,
} from '@mui/material';

import FieldSelector from '../fieldSelector';
import CustomTextField from '@/app/components/forms/customTextField';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';

const tableNames = [
  'students',
  'teachers',
  'classes',
  'subjects',
  'grades',
  'attendance',
  'timetables',
  'exams',
  'results',
  'fees',
  'parents',
  'administrators',
];

// Yup validation
const validationSchema = Yup.object({
  label: Yup.string().required('Label is required').min(2, 'Label must be at least 2 characters'),
  name: Yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  extension: Yup.string().required('Extension is required'),
  fields: Yup.array().min(1, 'Select at least one field').required('Fields are required'),
});

export default function TableDesigner() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      label: '',
      name: '',
      extension: '',
      fields: [],
    },
  });

  const extension = watch('extension');
  const [fieldOptions, setFieldOptions] = useState<string[]>([]);

  useEffect(() => {
    if (!extension) return;

    const fetchFields = async () => {
      const optionsMap: Record<string, string[]> = {
        students: ['id', 'first_name', 'last_name', 'date_of_birth', 'gender', 'class_id', 'enrollment_date', 'address', 'email', 'phone'],
        teachers: ['id', 'first_name', 'last_name', 'email', 'phone', 'hire_date', 'subject_id', 'gender', 'address'],
        classes: ['id', 'name', 'teacher_id', 'room_number', 'schedule'],
        subjects: ['id', 'name', 'code', 'description', 'class_level'],
        grades: ['id', 'student_id', 'subject_id', 'term', 'grade', 'remarks'],
        attendance: ['id', 'student_id', 'date', 'status', 'remarks'],
        timetables: ['id', 'class_id', 'day_of_week', 'start_time', 'end_time', 'subject_id', 'teacher_id'],
        exams: ['id', 'subject_id', 'class_id', 'exam_date', 'duration', 'term', 'total_marks'],
        results: ['id', 'exam_id', 'student_id', 'marks_obtained', 'grade', 'remarks'],
        fees: ['id', 'student_id', 'amount', 'due_date', 'status', 'payment_date', 'payment_method'],
        parents: ['id', 'student_id', 'first_name', 'last_name', 'phone', 'email', 'address', 'relationship'],
        administrators: ['id', 'first_name', 'last_name', 'email', 'role', 'phone', 'created_at'],
      };

      setFieldOptions(optionsMap[extension] || []);
    };

    fetchFields();
  }, [extension]);

  const onSubmit = (data: any) => {
    console.log('Form Submitted', data);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add New Table
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
        {/* Label */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Label</CustomInputLabel>
          <Controller
            name="label"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.label}
                helperText={errors.label?.message}
              />
            )}
          />
        </div>

        {/* Name */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Name</CustomInputLabel>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />
        </div>

        {/* Extension */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Extension</CustomInputLabel>
          <FormControl fullWidth error={!!errors.extension}>
            <Controller
              name="extension"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="">Select table</MenuItem>
                  {tableNames.map((table) => (
                    <MenuItem key={table} value={table}>
                      {table.charAt(0).toUpperCase() + table.slice(1)}
                    </MenuItem>
                  ))}
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.extension?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Field Selector */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <Controller
            name="fields"
            control={control}
            render={({ field, fieldState }) => (
              <FieldSelector
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error}
                options={fieldOptions}
              />
            )}
          />
        </div>

        {/* Submit */}
        <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
          <Button type="submit" variant="contained" color="primary">
            Add Table
          </Button>
        </div>
      </form>
    </Container>
  );
}
