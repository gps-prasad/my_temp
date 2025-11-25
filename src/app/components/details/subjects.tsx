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
import DynamicForm from '../dynamicForm';
import { subjectFormFieldsData } from './_constants';

// Validation schema
const validationSchema = Yup.object({
  subjectName: Yup.string()
    .required('Subject name is required')
    .min(2, 'Subject name must be at least 2 characters'),
  subjectCode: Yup.string()
    .required('Subject code is required')
    .matches(/^[A-Z0-9]{3,5}$/, 'Invalid subject code (3–5 uppercase letters or numbers)'),
  department: Yup.string().required('Department is required'),
  teacher: Yup.string().required('Teacher is required'),
  duration: Yup.number()
    .required('Duration is required')
    .min(1, 'Duration must be at least 1 hour'),
});

export default function SubjectsForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      subjectName: '',
      subjectCode: '',
      department: '',
      teacher: '',
      duration: 1,
    },
  });

  const onSubmit = (data: any) => {
    console.log('Form Submitted', data);
  };

  return (
    <DynamicForm formData={subjectFormFieldsData} />
    // <Container className={formStyles.formContainer}>
    //   <Typography variant="h4" component="h4" className={formStyles.formTitle}>
    //     Add New Subject
    //   </Typography>
    //   <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
    //     {/* Subject Name */}
    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <CustomInputLabel>Subject Name</CustomInputLabel>
    //       <Controller
    //         name="subjectName"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             error={!!errors.subjectName}
    //             helperText={errors.subjectName?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     {/* Subject Code */}
    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Subject Code</CustomInputLabel>
    //       <Controller
    //         name="subjectCode"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             error={!!errors.subjectCode}
    //             helperText={errors.subjectCode?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     {/* Department */}
    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Department</CustomInputLabel>
    //       <FormControl fullWidth error={!!errors.department}>
    //         <Controller
    //           name="department"
    //           control={control}
    //           render={({ field }) => (
    //             <CustomSelect {...field}>
    //               <MenuItem value="">Select department</MenuItem>
    //               <MenuItem value="Mathematics">Mathematics</MenuItem>
    //               <MenuItem value="Science">Science</MenuItem>
    //               <MenuItem value="History">History</MenuItem>
    //               <MenuItem value="Literature">Literature</MenuItem>
    //               <MenuItem value="Physical Education">Physical Education</MenuItem>
    //             </CustomSelect>
    //           )}
    //         />
    //         <FormHelperText>{errors.department?.message}</FormHelperText>
    //       </FormControl>
    //     </div>

    //     {/* Teacher */}
    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Teacher</CustomInputLabel>
    //       <FormControl fullWidth error={!!errors.teacher}>
    //         <Controller
    //           name="teacher"
    //           control={control}
    //           render={({ field }) => (
    //             <CustomSelect {...field}>
    //               <MenuItem value="">Select teacher</MenuItem>
    //               <MenuItem value="Mr. John">Mr. John</MenuItem>
    //               <MenuItem value="Ms. Smith">Ms. Smith</MenuItem>
    //               <MenuItem value="Dr. Adams">Dr. Adams</MenuItem>
    //               <MenuItem value="Mrs. Brown">Mrs. Brown</MenuItem>
    //             </CustomSelect>
    //           )}
    //         />
    //         <FormHelperText>{errors.teacher?.message}</FormHelperText>
    //       </FormControl>
    //     </div>

    //     {/* Duration */}
    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Duration (in hours)</CustomInputLabel>
    //       <Controller
    //         name="duration"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             type="number"
    //             error={!!errors.duration}
    //             helperText={errors.duration?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     {/* Submit Button */}
    //     <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
    //       <Button type="submit" variant="contained" color="primary">
    //         Add Subject
    //       </Button>
    //     </div>
    //   </form>
    // </Container>
  );
}
