'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Container, Button, MenuItem, FormHelperText, FormControl, Typography } from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';

// Validation schema
const validationSchema = Yup.object({
  firstName: Yup.string().required('First name is required').min(2, 'First name must be at least 2 characters'),
  lastName: Yup.string().required('Last name is required').min(2, 'Last name must be at least 2 characters'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  gender: Yup.string().required('Gender is required'),
  department: Yup.string().required('Department is required'),
  subject: Yup.string().required('Subject is required'),
});

export default function TeacherForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      gender: '',
      department: '',
      subject: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Form Submitted', data);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add New Teachers
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
        {/* First Name */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>First Name</CustomInputLabel>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
            )}
          />
        </div>

        {/* Last Name */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Last Name</CustomInputLabel>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            )}
          />
        </div>

        {/* Email */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Email</CustomInputLabel>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
        </div>

        {/* Gender */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Gender</CustomInputLabel>
          <FormControl fullWidth error={!!errors.gender}>
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="">Select Gender</MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.gender?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Department */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Department</CustomInputLabel>
          <FormControl fullWidth error={!!errors.department}>
            <Controller
              name="department"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="">Select Department</MenuItem>
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="History">History</MenuItem>
                  <MenuItem value="Literature">Literature</MenuItem>
                  <MenuItem value="Physical Education">Physical Education</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.department?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Subject */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Subject</CustomInputLabel>
          <FormControl fullWidth error={!!errors.subject}>
            <Controller
              name="subject"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="">Select Subject</MenuItem>
                  <MenuItem value="Algebra">Algebra</MenuItem>
                  <MenuItem value="Geometry">Geometry</MenuItem>
                  <MenuItem value="Physics">Physics</MenuItem>
                  <MenuItem value="Chemistry">Chemistry</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="Physical Education">Physical Education</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.subject?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Submit Button */}
        <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
          <Button type="submit" variant="contained" color="primary">
            Add Teacher
          </Button>
        </div>
      </form>
    </Container>
  );
}
