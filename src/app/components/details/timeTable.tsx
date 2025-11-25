'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Container,
  Button,
  Typography,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';

// ✅ Validation schema using Yup
const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  effectiveStartDate: Yup.date().required('Effective start date is required'),
  startTime: Yup.date().required('Start time is required'),
  effectiveEndDate: Yup.date().required('Effective end date is required'),
  endTime: Yup.date().required('End time is required'),
  periodsCount: Yup.number().required('Periods count is required').min(1, 'Must be at least 1'),
  defaultPeriodDuration: Yup.number()
    .required('Default period duration is required')
    .min(1, 'Must be at least 1 minute'),
});

export default function TimeConfigForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      name: '',
      effectiveStartDate: new Date(),
      startTime: new Date(),
      effectiveEndDate: new Date(),
      endTime: new Date(),
      periodsCount: 0,
      defaultPeriodDuration: 0,
    },
  });

  const onSubmit = (data: any) => {
    console.log('Form Submitted:', data);
  };

  return (
      <Container className={formStyles.formContainer}>
        <Typography variant="h4" component="h4" className={formStyles.formTitle}>
          Add Time Configuration
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>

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

          {/* Effective Start Date */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Effective Start Date</CustomInputLabel>
            <Controller
              name="effectiveStartDate"
              control={control}
              render={({ field }) => (
                <DatePicker
                  {...field}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: 'small',
                      error: !!errors.effectiveStartDate,
                      helperText: errors.effectiveStartDate?.message,
                    },
                  }}
                />
              )}
            />
          </div>

          {/* Start Time */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Start Time</CustomInputLabel>
            <Controller
              name="startTime"
              control={control}
              render={({ field }) => (
                <TimePicker
                  {...field}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: 'small',
                      error: !!errors.startTime,
                      helperText: errors.startTime?.message,
                    },
                  }}
                />
              )}
            />
          </div>

          {/* Effective End Date */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Effective End Date</CustomInputLabel>
            <Controller
              name="effectiveEndDate"
              control={control}
              render={({ field }) => (
                <DatePicker
                  {...field}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: 'small',
                      error: !!errors.effectiveEndDate,
                      helperText: errors.effectiveEndDate?.message,
                    },
                  }}
                />
              )}
            />
          </div>

          {/* End Time */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>End Time</CustomInputLabel>
            <Controller
              name="endTime"
              control={control}
              render={({ field }) => (
                <TimePicker
                  {...field}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: 'small',
                      error: !!errors.endTime,
                      helperText: errors.endTime?.message,
                    },
                  }}
                />
              )}
            />
          </div>

          {/* Periods Count */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Periods Count</CustomInputLabel>
            <Controller
              name="periodsCount"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  type="number"
                  fullWidth
                  error={!!errors.periodsCount}
                  helperText={errors.periodsCount?.message}
                />
              )}
            />
          </div>

          {/* Default Period Duration */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Default Period Duration (min)</CustomInputLabel>
            <Controller
              name="defaultPeriodDuration"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  type="number"
                  fullWidth
                  error={!!errors.defaultPeriodDuration}
                  helperText={errors.defaultPeriodDuration?.message}
                />
              )}
            />
          </div>

          {/* Submit Button */}
          <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
            <Button type="submit" variant="contained" color="primary">
              Save Time Configuration
            </Button>
          </div>
        </form>
      </Container>
  );
}