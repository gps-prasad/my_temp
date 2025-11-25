'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Container,
  Button,
  MenuItem,
  Select,
  FormControl,
  FormHelperText,
  Typography,
} from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';
import CustomSelect from '../forms/customSelect';

const validationSchema = Yup.object({
  weekday: Yup.string().required('Weekday is required'),
  periodsCount: Yup.number().required('Periods count is required').min(1, 'Must be at least 1'),
  periodDuration: Yup.number().required('Period duration is required').min(1, 'Minimum 1 minute'),
  dayType: Yup.string().oneOf(['Working', 'Non-working'], 'Invalid Day Type').required('Day type is required'),
  comments: Yup.string().optional(),
});

export default function TimeTableDayConfigForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      weekday: '',
      periodsCount: 0,
      periodDuration: 0,
      dayType: 'Working',
      comments: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Day Configuration Submitted:', data);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add Day Configuration
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>

        {/* Time Table (Disabled Field) */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Time Table</CustomInputLabel>
          <CustomTextField
            fullWidth
            size="small"
            value="Summer School Timetable"
            disabled
          />
        </div>

        {/* Weekday */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Weekday</CustomInputLabel>
          <FormControl fullWidth error={!!errors.weekday}>
            <Controller
              name="weekday"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                    <MenuItem key={day} value={day}>
                      {day}
                    </MenuItem>
                  ))}
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.weekday?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Periods Count */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Periods Count</CustomInputLabel>
          <Controller
            name="periodsCount"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                type="number"
                error={!!errors.periodsCount}
                helperText={errors.periodsCount?.message}
              />
            )}
          />
        </div>

        {/* Period Duration */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Period Duration (min)</CustomInputLabel>
          <Controller
            name="periodDuration"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                type="number"
                error={!!errors.periodDuration}
                helperText={errors.periodDuration?.message}
              />
            )}
          />
        </div>

        {/* Day Type */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Day Type</CustomInputLabel>
          <FormControl fullWidth error={!!errors.dayType}>
            <Controller
              name="dayType"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Working">Working</MenuItem>
                  <MenuItem value="Non-working">Non-working</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.dayType?.message}</FormHelperText>
          </FormControl>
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
                multiline
                rows={3}
              />
            )}
          />
        </div>

        {/* Submit Button */}
        <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
          <Button type="submit" variant="contained" color="primary">
            Save Day Configuration
          </Button>
        </div>
      </form>
    </Container>
  );
}
