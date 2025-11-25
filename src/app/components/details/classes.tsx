'use client';

import React from 'react';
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

import CustomTextField from '@/app/components/forms/customTextField';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';
import { useRecordContext } from '@/app/(Pages)/List/[recordId]/_context';
import { useToastContext } from '@/app/lib/contextProviders/toastContext';
import DynamicForm from '../dynamicForm';
import { classFormFieldsData } from './_constants';


const validationSchema = Yup.object({
  className: Yup.string()
    .required('Class name is required')
    .min(2, 'Class name must be at least 2 characters'),
  grade: Yup.string().required('Grade is required'),
  subject: Yup.string().required('Subject is required'),
  teacher: Yup.string().required('Teacher is required'),
  year: Yup.number()
    .required('Year is required')
    .min(2000, 'Year must be 2000 or later'),
});

export default function ClassesForm() {
  // const {
  //   control,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm({
  //   resolver: yupResolver(validationSchema),
  //   defaultValues: {
  //     className: '',
  //     grade: '',
  //     subject: '',
  //     teacher: '',
  //     year: new Date().getFullYear(),
  //   },
  // });
    const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { detailsFormRef, submitData } = useRecordContext();
  const {showError} = useToastContext()

  const onSubmit = (data: any) => {
    submitData(data)
  };

  const onerror = () => {
    showError("Some fields contain invalid data. Please review and try again.")
  }
  return (<DynamicForm formData={classFormFieldsData}/>)
  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add New Class
      </Typography>
      <form ref={detailsFormRef} onSubmit={handleSubmit(onSubmit,onerror)} className={formStyles.form}>
        {/* Class Name */}
        <div className={`${formStyles.inputField} col-span-2`}>
          <CustomInputLabel>Class Name</CustomInputLabel>
          <Controller
            name="className"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                placeholder="Enter class name"
                error={!!errors.className}
              />
            )}
          />
        </div>

        {/* Grade */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Grade</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.grade}>
            <Controller
              name="grade"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} displayEmpty>
                  <MenuItem value="" disabled>Select grade</MenuItem>
                  <MenuItem value="1">1</MenuItem>
                  <MenuItem value="2">2</MenuItem>
                  <MenuItem value="3">3</MenuItem>
                  <MenuItem value="4">4</MenuItem>
                  <MenuItem value="5">5</MenuItem>
                </CustomSelect>
              )}
            />
          </FormControl>
        </div>

        {/* Subject */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Subject</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.subject}>
            <Controller
              name="subject"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} displayEmpty>
                  <MenuItem value="" disabled>Select subject</MenuItem>
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="History">History</MenuItem>
                  <MenuItem value="Literature">Literature</MenuItem>
                  <MenuItem value="Physical Education">Physical Education</MenuItem>
                </CustomSelect>
              )}
            />
          </FormControl>
        </div>

        {/* Teacher */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Teacher</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.teacher}>
            <Controller
              name="teacher"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} displayEmpty>
                  <MenuItem value="" disabled>Select teacher</MenuItem>
                  <MenuItem value="Mr. John">Mr. John</MenuItem>
                  <MenuItem value="Ms. Smith">Ms. Smith</MenuItem>
                  <MenuItem value="Dr. Adams">Dr. Adams</MenuItem>
                  <MenuItem value="Mrs. Brown">Mrs. Brown</MenuItem>
                </CustomSelect>
              )}
            />
          </FormControl>
        </div>

        {/* Year */}
        <div className={`${formStyles.inputField} col-span-1`}>
          <CustomInputLabel>Year</CustomInputLabel>
          <Controller
            name="year"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                type="number"
                error={!!errors.year}
              />
            )}
          />
        </div>
      </form>
    </Container>
  );
}
