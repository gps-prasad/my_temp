'use client';

import React from 'react';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Container,
  FormControl,
  MenuItem,
  FormHelperText,
  Button,
  Typography,
  Tooltip,
} from '@mui/material';

import AsyncAutocomplete from '../ui/typeHead';
import CustomTextField from '@/app/components/forms/customTextField';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';
import WatchList from '../ui/watchList';
import InfoIcon from '@mui/icons-material/Info';
import ConnectTooltip from '../ui/connectTooltip';
import CodeEditor from '../forms/codeEditor';
import CodeField from '../forms/codeField';

const schoolSubjects = [
  { key: "mathematics", label: "Mathematics" },
  { key: "english", label: "English" },
  { key: "science", label: "Science" },
  { key: "biology", label: "Biology" },
  { key: "chemistry", label: "Chemistry" },
  { key: "physics", label: "Physics" },
  { key: "history", label: "History" },
  { key: "geography", label: "Geography" },
  { key: "civics", label: "Civics" },
  { key: "economics", label: "Economics" },
  { key: "political_science", label: "Political Science" },
  { key: "environmental_science", label: "Environmental Science" },
  { key: "computer_science", label: "Computer Science" },
  { key: "information_technology", label: "Information Technology" },
  { key: "physical_education", label: "Physical Education" },
  { key: "art", label: "Art" },
  { key: "music", label: "Music" },
  { key: "drama", label: "Drama" },
  { key: "health_education", label: "Health Education" },
  { key: "social_studies", label: "Social Studies" },
  { key: "spanish", label: "Foreign Language - Spanish" },
  { key: "french", label: "Foreign Language - French" },
  { key: "german", label: "Foreign Language - German" },
  { key: "mandarin", label: "Foreign Language - Mandarin" },
  { key: "business_studies", label: "Business Studies" },
  { key: "accounting", label: "Accounting" },
  { key: "psychology", label: "Psychology" },
  { key: "philosophy", label: "Philosophy" },
  { key: "religious_studies", label: "Religious Studies" },
  { key: "design_technology", label: "Design and Technology" },
  { key: "home_economics", label: "Home Economics" },
  { key: "engineering", label: "Engineering" },
  { key: "media_studies", label: "Media Studies" },
  { key: "sociology", label: "Sociology" },
  { key: "robotics", label: "Robotics" },
  { key: "astronomy", label: "Astronomy" },
  { key: "ethics", label: "Ethics" },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchSubjectsAndYears = async () => {
  await sleep(500);
  return schoolSubjects;
};

const validationSchema = Yup.object({
  firstName: Yup.string().required('First name is required').min(2, 'At least 2 characters'),
  lastName: Yup.string().required('Last name is required').min(2, 'At least 2 characters'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  gender: Yup.string().required('Gender is required'),
  course: Yup.object()
    .shape({
      key: Yup.string().required(),
      label: Yup.string().required(),
    })
    .nullable()
    .required('Course is required'),
  code: Yup.string().required('Code is required'),
  watchList: Yup.array(),
});

export default function StudentForm() {
  const methods = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      gender: '',
      course: { key: '', label: '' },
      code: '',
      watchList: ['p1', 'p2'],
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = methods;
  const [items, setItems] = React.useState(['p1', 'p2']);

  const onSubmit = (data: any) => {
    console.log('Form Submitted', data);
  };

  const onError = (error: any) => {
    console.log('Form Error', error);
  };

  return (
    <FormProvider {...methods}>
      <Container className={formStyles.formContainer}>
        <Typography variant="h4" component="h4" className={formStyles.formTitle}>
          Add New Student
        </Typography>
        <form onSubmit={handleSubmit(onSubmit,onError)} className={formStyles.form}>
          {/* First Name */}
          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel sx={{display:'flex',alignItems:'center',gap:'5px'}} >First Name <ConnectTooltip title="Details tooltip" arrow placement="top">
                <InfoIcon sx={{fontSize:'12px',display:'block',fill:'white',stroke:'black',backgroundColor:'black',borderRadius:'50%',cursor:'pointer'}}/>
            </ConnectTooltip></CustomInputLabel>
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  fullWidth
                  inputProps={{
                    readOnly: true,
                  }}
                  disabled={true}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              )}
            />
          </div>

          <div className={`${formStyles.inputField} col-span-1`}>
            <CustomInputLabel>Watch List</CustomInputLabel>
            <Controller
              name="watchList"
              control={control}
              render={({ field }) => (
                <WatchList {...field} value={field.value || []} onChange={field.onChange}/>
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
            <FormControl fullWidth variant="outlined" error={!!errors.gender}>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <CustomSelect {...field} displayEmpty>
                    <MenuItem value="" disabled>Select gender</MenuItem>
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </CustomSelect>
                )}
              />
              <FormHelperText>{errors.gender?.message}</FormHelperText>
            </FormControl>
          </div>

          {/* Course */}
          <div className={`${formStyles.inputField} col-span-2`}>
            <CustomInputLabel>Course</CustomInputLabel>
            <FormControl fullWidth error={!!errors.course}>
              <AsyncAutocomplete
                name="course"
                label="Course"
                fetchOptions={fetchSubjectsAndYears}
              />
              <FormHelperText>{errors.course?.message}</FormHelperText>
            </FormControl>
          </div>

          {/* Submit */}
          <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
            <Button type="submit" variant="contained" color="primary">
              Add Student
            </Button>
          </div>
        </form>
      </Container>
    </FormProvider>
  );
}
