'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Container, MenuItem, Typography } from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomSelect from '@/app/components/forms/customSelect';
import formStyles from '@/app/styles/forms.module.css';

// Validation schema
const validationSchema = Yup.object({
  day: Yup.string().required('Day is required'),
  startTime: Yup.string().required('Start time is required'),
  endTime: Yup.string().required('End time is required'),
  comments: Yup.string().optional(),
});

export default function TimeTablePeriodForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      day: '',
      startTime: '',
      endTime: '',
      comments: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Period Submitted:', data);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add Period
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>

        {/* Day */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Day</CustomInputLabel>
          <Controller
            name="day"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} fullWidth error={!!errors.day}>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <MenuItem key={day} value={day}>
                    {day}
                  </MenuItem>
                ))}
              </CustomSelect>
            )}
          />
          {errors.day && <p className="text-sm text-red-600 mt-1">{errors.day.message}</p>}
        </div>

        <div className="col-span-1"></div>

        {/* Start Time */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Start Time</CustomInputLabel>
          <Controller
            name="startTime"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                type="time"
                fullWidth
                size="small"
                error={!!errors.startTime}
                helperText={errors.startTime?.message}
              />
            )}
          />
        </div>

        {/* End Time */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>End Time</CustomInputLabel>
          <Controller
            name="endTime"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                type="time"
                fullWidth
                size="small"
                error={!!errors.endTime}
                helperText={errors.endTime?.message}
              />
            )}
          />
        </div>

        {/* Comments */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Comments</CustomInputLabel>
          <Controller
            name="comments"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                size="small"
                multiline
              />
            )}
          />
        </div>

        {/* Submit Button */}
        <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
          <Button type="submit" variant="contained" color="primary">
            Save Period
          </Button>
        </div>
      </form>
    </Container>
  );
}
