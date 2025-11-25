'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Container, Typography } from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';

// Validation schema
const validationSchema = Yup.object({
  reason: Yup.string().required('Reason is required'),
  date: Yup.string().required('Date is required'),
});

export default function TimeTableHolidayForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      reason: '',
      date: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Holiday Submitted:', data);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add Holiday
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>

        {/* Reason */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Reason</CustomInputLabel>
          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                size="small"
                error={!!errors.reason}
                helperText={errors.reason?.message}
              />
            )}
          />
        </div>

        {/* Date */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Date</CustomInputLabel>
          <Controller
            name="date"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                type="date"
                size="small"
                InputLabelProps={{ shrink: true }}
                error={!!errors.date}
                helperText={errors.date?.message}
              />
            )}
          />
        </div>

        {/* Submit Button */}
        <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
          <Button type="submit" variant="contained" color="primary">
            Add Holiday
          </Button>
        </div>
      </form>
    </Container>
  );
}