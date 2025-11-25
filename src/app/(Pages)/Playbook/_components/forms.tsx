// 'use client';

// import React from 'react';
// import { useForm, Controller } from 'react-hook-form';
// import * as Yup from 'yup';
// import { yupResolver } from '@hookform/resolvers/yup';
// import { Button, MenuItem, FormControl, Container, FormHelperText, Typography, Accordion, AccordionSummary, AccordionDetails, Box } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import formStyles from '@/app/styles/forms.module.css'
// import { StepData } from '@/app/types/playbook';
// import CustomTextField from '@/app/components/forms/customTextField';
// import CustomInputLabel from '@/app/components/forms/customInputLabel';
// import CustomSelect from '@/app/components/forms/customSelect';
// import styles from '@/app/components/forms1.module.css';


// // Validation schema using Yup
// const validationSchema = Yup.object({
//   firstName: Yup.string().required('First name is required').min(2, 'First name must be at least 2 characters'),
//   lastName: Yup.string().required('Last name is required').min(2, 'Last name must be at least 2 characters'),
//   email: Yup.string().email('Invalid email format').required('Email is required'),
//   gender: Yup.string().required('Gender is required'),
//   course: Yup.string().required('Course is required'),
// });

// export function PrimaryDetailsForm ({steps,setSteps,step,setActiveStep}:{steps:StepData[],setSteps:React.Dispatch<React.SetStateAction<StepData[]>>,step:number,setActiveStep:React.Dispatch<React.SetStateAction<number>>}) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(validationSchema),
//     defaultValues: {
//       firstName: '',
//       lastName: '',
//       email: '',
//       gender: '',
//       course: '',
//     },
//   });

//   const onSubmit = (data:any) => {
//     console.log('Form Submitted', data);
//     steps[step].status = 'Completed'
//     if (steps.length > step+1) {
//       steps[step+1].status = 'Inprogress'
//     }
//     setSteps([...steps])
//     setActiveStep(step+1)
//   };

//   return (
//     <Container className={formStyles.formContainer}>
//       <Typography variant="h4" component="h4" className={formStyles.formTitle}>
//         Add Student Primary Details
//       </Typography>

//       <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
//         {/* First Name */}
//         <div className={`${formStyles.inputField} col-span-1`}>
//           <CustomInputLabel>First Name</CustomInputLabel>
//           <Controller
//             name="firstName"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.firstName}
//                 helperText={errors.firstName?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Last Name */}
//         <div className={`${formStyles.inputField} col-span-1`}>
//           <CustomInputLabel>Last Name</CustomInputLabel>
//           <Controller
//             name="lastName"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.lastName}
//                 helperText={errors.lastName?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Email */}
//         <div className={`${formStyles.inputField} col-span-1`}>
//           <CustomInputLabel>Email</CustomInputLabel>
//           <Controller
//             name="email"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.email}
//                 helperText={errors.email?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Gender */}
//         <div className={`${formStyles.inputField} col-span-1`}>
//           <CustomInputLabel>Gender</CustomInputLabel>
//           <FormControl fullWidth variant="outlined" error={!!errors.gender}>
//             <Controller
//               name="gender"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Male">Male</MenuItem>
//                   <MenuItem value="Female">Female</MenuItem>
//                   <MenuItem value="Other">Other</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.gender?.message}</FormHelperText>
//           </FormControl>
//         </div>

//         {/* Course */}
//         <div className={`${formStyles.inputField} col-span-2`}>
//           <CustomInputLabel>Course</CustomInputLabel>
//           <FormControl fullWidth variant="outlined" error={!!errors.course}>
//             <Controller
//               name="course"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Mathematics">Mathematics</MenuItem>
//                   <MenuItem value="Computer Science">Computer Science</MenuItem>
//                   <MenuItem value="Biology">Biology</MenuItem>
//                   <MenuItem value="Physics">Physics</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.course?.message}</FormHelperText>
//           </FormControl>
//         </div>

//         {/* Submit Button */}
//         <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
//           <Button size="small" type="submit" variant="contained" color="primary">
//             Mark as completed
//           </Button>
//         </div>
//       </form>
//     </Container>
//   );
// };


// const transportValidationSchema = Yup.object().shape({
//   transportMode: Yup.string()
//     .required('Transport mode is required'),

//   pickupLocation: Yup.string()
//     .required('Pickup location is required')
//     .min(2, 'Pickup location must be at least 2 characters'),

//   dropLocation: Yup.string()
//     .required('Drop location is required')
//     .min(2, 'Drop location must be at least 2 characters'),

//   busNumber: Yup.string()
//     .required('Bus number is required')
//     .matches(/^[A-Za-z0-9-]+$/, 'Bus number must be alphanumeric'),

//   driverName: Yup.string()
//     .required('Driver name is required')
//     .min(2, 'Driver name must be at least 2 characters'),
// });

// export function TransportDetailsForm({steps,setSteps,step,setActiveStep}:{steps:StepData[],setSteps:React.Dispatch<React.SetStateAction<StepData[]>>,step:number,setActiveStep:React.Dispatch<React.SetStateAction<number>>}) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(transportValidationSchema),
//     defaultValues: {
//       transportMode: '',
//       pickupLocation: '',
//       dropLocation: '',
//       busNumber: '',
//       driverName: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Transport Form Submitted', data);
//     setActiveStep((prevActiveStep) => prevActiveStep + 1)
//   };

//   return (
//     <Container className="formContainer">
//       <Typography variant="h4" component="h4" className="form-title">
//         Add Transport Details
//       </Typography>
//       <form onSubmit={handleSubmit(onSubmit)} className="form">
//         {/* Transport Mode */}
//         <div className="input-field col-span-1">
//           <CustomInputLabel>Transport Mode</CustomInputLabel>
//           <FormControl fullWidth variant="outlined" error={!!errors.transportMode}>
//             <Controller
//               name="transportMode"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Bus">Bus</MenuItem>
//                   <MenuItem value="Van">Van</MenuItem>
//                   <MenuItem value="Car">Car</MenuItem>
//                   <MenuItem value="Other">Other</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.transportMode?.message}</FormHelperText>
//           </FormControl>
//         </div>

//         {/* Pickup Location */}
//         <div className="input-field col-span-1">
//           <CustomInputLabel>Pickup Location</CustomInputLabel>
//           <Controller
//             name="pickupLocation"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.pickupLocation}
//                 helperText={errors.pickupLocation?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Drop Location */}
//         <div className="input-field col-span-1">
//           <CustomInputLabel>Drop Location</CustomInputLabel>
//           <Controller
//             name="dropLocation"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.dropLocation}
//                 helperText={errors.dropLocation?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Bus Number */}
//         <div className="input-field col-span-1">
//           <CustomInputLabel>Bus Number</CustomInputLabel>
//           <Controller
//             name="busNumber"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.busNumber}
//                 helperText={errors.busNumber?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Driver Name */}
//         <div className="input-field col-span-1">
//           <CustomInputLabel>Driver Name</CustomInputLabel>
//           <Controller
//             name="driverName"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 variant="outlined"
//                 error={!!errors.driverName}
//                 helperText={errors.driverName?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Submit Button */}
//         <div className='input-field col-span-2 flex justify-end'>
//             <Button size='small' type="submit" variant="contained" color="primary">
//               Mark as completed
//             </Button>
//         </div>
//       </form>
//     </Container>
//   );
// }


// const parentValidationSchema = Yup.object().shape({
//   fatherName: Yup.string()
//     .required("Father's name is required")
//     .min(2, 'Minimum 2 characters'),

//   fatherPhone: Yup.string()
//     .required("Father's phone is required")
//     .matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),

//   fatherEmail: Yup.string()
//     .required("Father's email is required")
//     .email('Enter a valid email'),

//   motherName: Yup.string()
//     .required("Mother's name is required")
//     .min(2, 'Minimum 2 characters'),

//   motherPhone: Yup.string()
//     .required("Mother's phone is required")
//     .matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),

//   motherEmail: Yup.string()
//     .required("Mother's email is required")
//     .email('Enter a valid email'),
// });

// export function ParentDetailsForm({steps,setSteps,step,setActiveStep}:{steps:StepData[],setSteps:React.Dispatch<React.SetStateAction<StepData[]>>,step:number,setActiveStep:React.Dispatch<React.SetStateAction<number>>}) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(parentValidationSchema),
//     defaultValues: {
//       fatherName: '',
//       fatherPhone: '',
//       fatherEmail: '',
//       motherName: '',
//       motherPhone: '',
//       motherEmail: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Parent Details Submitted:', data);
//     setActiveStep((prevActiveStep) => prevActiveStep + 1)
//   };

//   return (
//     <Container className="formContainer">
//       <Typography variant="h4" component="h4" className="form-title">
//         Add Parent Details
//       </Typography>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         {/* Father Section */}
//         <Accordion className='col-span-2' style={{boxShadow:'none'}} defaultExpanded>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{padding:'0px'}}>
//             <Typography variant="h6">Father's Details</Typography>
//           </AccordionSummary>
//           <AccordionDetails className='form' sx={{padding:'0px'}}>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Father's Name</CustomInputLabel>
//               <Controller
//                 name="fatherName"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.fatherName}
//                     helperText={errors.fatherName?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Father's Phone</CustomInputLabel>
//               <Controller
//                 name="fatherPhone"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.fatherPhone}
//                     helperText={errors.fatherPhone?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Father's Email</CustomInputLabel>
//               <Controller
//                 name="fatherEmail"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.fatherEmail}
//                     helperText={errors.fatherEmail?.message}
//                   />
//                 )}
//               />
//             </div>

//           </AccordionDetails>
//         </Accordion>

//         {/* Mother Section */}
//         <Accordion className='col-span-2' style={{boxShadow:'none'}}>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{padding:'0px'}}>
//             <Typography variant="h6">Mother's Details</Typography>
//           </AccordionSummary>
//           <AccordionDetails className='form' sx={{padding:'0px'}}>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Mother's Name</CustomInputLabel>
//               <Controller
//                 name="motherName"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.motherName}
//                     helperText={errors.motherName?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Mother's Phone</CustomInputLabel>
//               <Controller
//                 name="motherPhone"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.motherPhone}
//                     helperText={errors.motherPhone?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Mother's Email</CustomInputLabel>
//               <Controller
//                 name="motherEmail"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.motherEmail}
//                     helperText={errors.motherEmail?.message}
//                   />
//                 )}
//               />
//             </div>

//           </AccordionDetails>
//         </Accordion>

//         {/* Submit Button */}
//         <div className='input-field col-span-2 flex justify-end'>
//             <Button size='small' type="submit" variant="contained" color="primary">
//               Mark as completed
//             </Button>
//         </div>
//       </form>
//     </Container>
//   );
// }


// const communicationValidationSchema = Yup.object().shape({
//   permanentAddress: Yup.string()
//     .required('Permanent address is required'),
//   permanentCity: Yup.string()
//     .required('City is required'),
//   permanentZip: Yup.string()
//     .required('Zip code is required')
//     .matches(/^\d{5,6}$/, 'Enter a valid zip code'),

//   currentAddress: Yup.string()
//     .required('Current address is required'),
//   currentCity: Yup.string()
//     .required('City is required'),
//   currentZip: Yup.string()
//     .required('Zip code is required')
//     .matches(/^\d{5,6}$/, 'Enter a valid zip code'),

//   guardianAddress: Yup.string()
//     .required("Guardian's address is required"),
//   guardianCity: Yup.string()
//     .required('City is required'),
//   guardianZip: Yup.string()
//     .required('Zip code is required')
//     .matches(/^\d{5,6}$/, 'Enter a valid zip code'),
// });

// export function CommunicationDetailsForm({steps,setSteps,step,setActiveStep}:{steps:StepData[],setSteps:React.Dispatch<React.SetStateAction<StepData[]>>,step:number,setActiveStep:React.Dispatch<React.SetStateAction<number>>}) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(communicationValidationSchema),
//     defaultValues: {
//       permanentAddress: '',
//       permanentCity: '',
//       permanentZip: '',
//       currentAddress: '',
//       currentCity: '',
//       currentZip: '',
//       guardianAddress: '',
//       guardianCity: '',
//       guardianZip: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Communication Details Submitted:', data);
//     setActiveStep((prevActiveStep) => prevActiveStep + 1)
//   };

//   return (
//     <Container className="formContainer">
//       <Typography variant="h4" component="h4" className="form-title">
//         Communication Details
//       </Typography>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         {/* Permanent Address */}
//         <Accordion className="col-span-2" sx={{boxShadow:'none'}} defaultExpanded>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{padding:'0px'}}>
//             <Typography variant="h6">Permanent Address</Typography>
//           </AccordionSummary>
//           <AccordionDetails className="form">
//             <div className="input-field col-span-2">
//               <CustomInputLabel>Address</CustomInputLabel>
//               <Controller
//                 name="permanentAddress"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     multiline
//                     rows={2}
//                     variant="outlined"
//                     error={!!errors.permanentAddress}
//                     helperText={errors.permanentAddress?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>City</CustomInputLabel>
//               <Controller
//                 name="permanentCity"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.permanentCity}
//                     helperText={errors.permanentCity?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Zip Code</CustomInputLabel>
//               <Controller
//                 name="permanentZip"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.permanentZip}
//                     helperText={errors.permanentZip?.message}
//                   />
//                 )}
//               />
//             </div>
//           </AccordionDetails>
//         </Accordion>

//         {/* Current Address */}
//         <Accordion className="col-span-2" sx={{boxShadow:'none'}}>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{padding:'0px'}}>
//             <Typography variant="h6">Current Address</Typography>
//           </AccordionSummary>
//           <AccordionDetails className="form">
//             <div className="input-field col-span-2">
//               <CustomInputLabel>Address</CustomInputLabel>
//               <Controller
//                 name="currentAddress"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     multiline
//                     rows={2}
//                     variant="outlined"
//                     error={!!errors.currentAddress}
//                     helperText={errors.currentAddress?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>City</CustomInputLabel>
//               <Controller
//                 name="currentCity"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.currentCity}
//                     helperText={errors.currentCity?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Zip Code</CustomInputLabel>
//               <Controller
//                 name="currentZip"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.currentZip}
//                     helperText={errors.currentZip?.message}
//                   />
//                 )}
//               />
//             </div>
//           </AccordionDetails>
//         </Accordion>

//         {/* Guardian Address */}
//         <Accordion className="col-span-2" sx={{boxShadow:'none'}}>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{padding:'0px'}}>
//             <Typography variant="h6">Guardian's Address</Typography>
//           </AccordionSummary>
//           <AccordionDetails className="form">
//             <div className="input-field col-span-2">
//               <CustomInputLabel>Address</CustomInputLabel>
//               <Controller
//                 name="guardianAddress"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     multiline
//                     rows={2}
//                     variant="outlined"
//                     error={!!errors.guardianAddress}
//                     helperText={errors.guardianAddress?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>City</CustomInputLabel>
//               <Controller
//                 name="guardianCity"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.guardianCity}
//                     helperText={errors.guardianCity?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field col-span-1">
//               <CustomInputLabel>Zip Code</CustomInputLabel>
//               <Controller
//                 name="guardianZip"
//                 control={control}
//                 render={({ field }) => (
//                   <CustomTextField
//                     {...field}
//                     fullWidth
//                     variant="outlined"
//                     error={!!errors.guardianZip}
//                     helperText={errors.guardianZip?.message}
//                   />
//                 )}
//               />
//             </div>
//           </AccordionDetails>
//         </Accordion>

//         {/* Submit Button */}
//         <div className='input-field col-span-2 flex justify-end'>
//             <Button size='small' type="submit" variant="contained" color="primary">
//               Mark as completed
//             </Button>
//         </div>
//       </form>
//     </Container>
//   );
// }

// 'use client';

// import React from 'react';
// import { Controller, useForm } from 'react-hook-form';
// import { yupResolver } from '@hookform/resolvers/yup';
// import * as Yup from 'yup';
// import {
//   Accordion,
//   AccordionDetails,
//   AccordionSummary,
//   Button,
//   Container,
//   Typography,
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import CustomInputLabel from '@/app/components/forms/customInputLabel';
// import CustomTextField from '@/app/components/forms/customTextField';
// import styles from './forms1.module.css';

// const parentValidationSchema = Yup.object().shape({
//   fatherName: Yup.string().required("Father's name is required").min(2, 'Minimum 2 characters'),
//   fatherPhone: Yup.string().required("Father's phone is required").matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),
//   fatherEmail: Yup.string().required("Father's email is required").email('Enter a valid email'),
//   motherName: Yup.string().required("Mother's name is required").min(2, 'Minimum 2 characters'),
//   motherPhone: Yup.string().required("Mother's phone is required").matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),
//   motherEmail: Yup.string().required("Mother's email is required").email('Enter a valid email'),
// });


// export function ParentDetailsForm({
//   steps,
//   setSteps,
//   step,
//   setActiveStep,
// }: {
//   steps: StepData[];
//   setSteps: React.Dispatch<React.SetStateAction<StepData[]>>;
//   step: number;
//   setActiveStep: React.Dispatch<React.SetStateAction<number>>;
// }) {
//   const { control, handleSubmit, formState: { errors } } = useForm({
//     resolver: yupResolver(parentValidationSchema),
//     defaultValues: {
//       fatherName: '',
//       fatherPhone: '',
//       fatherEmail: '',
//       motherName: '',
//       motherPhone: '',
//       motherEmail: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Parent Details Submitted:', data);
//     setActiveStep((prev: number) => prev + 1);
//   };

//   return (
//     <Container className={styles.formContainer}>
//       <Typography variant="h4" className={styles.formTitle}>Add Parent Details</Typography>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <Accordion defaultExpanded className={styles.accordion}>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography variant="h6">Father's Details</Typography></AccordionSummary>
//           <AccordionDetails className={styles.form}>
//             {(['fatherName', 'fatherPhone', 'fatherEmail'] as const).map((field) => (
//               <div className={`${styles.inputField} ${styles.colSpan1}`} key={field}>
//                 <CustomInputLabel>{field.replace('father', "Father's ")}</CustomInputLabel>
//                 <Controller
//                   name={field as 'fatherName' | 'fatherPhone' | 'fatherEmail'}
//                   control={control}
//                   render={({ field: controllerField }) => (
//                     <CustomTextField
//                       {...controllerField}
//                       fullWidth
//                       variant="outlined"
//                       error={!!errors[field]}
//                       helperText={errors[field]?.message}
//                     />
//                   )}
//                 />
//               </div>
//             ))}
//           </AccordionDetails>
//         </Accordion>

//         <Accordion className={styles.accordion}>
//           <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography variant="h6">Mother's Details</Typography></AccordionSummary>
//           <AccordionDetails className={styles.form}>
//             {(['motherName', 'motherPhone', 'motherEmail'] as const).map((field) => (
//               <div className={`${styles.inputField} ${styles.colSpan1}`} key={field}>
//                 <CustomInputLabel>{field.replace('mother', "Mother's ")}</CustomInputLabel>
//                 <Controller
//                   name={field}
//                   control={control}
//                   render={({ field: controllerField }) => (
//                     <CustomTextField
//                       {...controllerField}
//                       fullWidth
//                       variant="outlined"
//                       error={!!errors[field]}
//                       helperText={errors[field]?.message}
//                     />
//                   )}
//                 />
//               </div>
//             ))}
//           </AccordionDetails>
//         </Accordion>

//         <div className={`${styles.inputField} ${styles.colSpan2} ${styles.flexEnd}`}>
//           <Button size="small" type="submit" variant="contained" color="primary">Mark as completed</Button>
//         </div>
//       </form>
//     </Container>
//   );
// }

// const communicationValidationSchema = Yup.object().shape({
//   permanentAddress: Yup.string().required('Permanent address is required'),
//   permanentCity: Yup.string().required('City is required'),
//   permanentZip: Yup.string().required('Zip code is required').matches(/^\d{5,6}$/, 'Enter a valid zip code'),
//   currentAddress: Yup.string().required('Current address is required'),
//   currentCity: Yup.string().required('City is required'),
//   currentZip: Yup.string().required('Zip code is required').matches(/^\d{5,6}$/, 'Enter a valid zip code'),
//   guardianAddress: Yup.string().required("Guardian's address is required"),
//   guardianCity: Yup.string().required('City is required'),
//   guardianZip: Yup.string().required('Zip code is required').matches(/^\d{5,6}$/, 'Enter a valid zip code'),
// });

// import { StepData } from '@/app/types/playbook';

// export function CommunicationDetailsForm({
//   steps,
//   setSteps,
//   step,
//   setActiveStep,
// }: {
//   steps: StepData[];
//   setSteps: React.Dispatch<React.SetStateAction<StepData[]>>;
//   step: number;
//   setActiveStep: React.Dispatch<React.SetStateAction<number>>;
// }) {
//   const { control, handleSubmit, formState: { errors } } = useForm({
//     resolver: yupResolver(communicationValidationSchema),
//     defaultValues: {
//       permanentAddress: '',
//       permanentCity: '',
//       permanentZip: '',
//       currentAddress: '',
//       currentCity: '',
//       currentZip: '',
//       guardianAddress: '',
//       guardianCity: '',
//       guardianZip: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Communication Details Submitted:', data);
//     setActiveStep((prev) => prev + 1);
//   };

//   const fields: { label: string; prefix: 'permanent' | 'current' | 'guardian' }[] = [
//     { label: 'Permanent Address', prefix: 'permanent' },
//     { label: 'Current Address', prefix: 'current' },
//     { label: "Guardian's Address", prefix: 'guardian' },
//   ];

//   return (
//     <Container className={styles.formContainer}>
//       <Typography variant="h4" className={styles.formTitle}>Communication Details</Typography>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         {fields.map(({ label, prefix }) => (
//           <Accordion key={prefix} defaultExpanded className={styles.accordion}>
//             <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography variant="h6">{label}</Typography></AccordionSummary>
//             <AccordionDetails className={styles.form}>
//               <div className={`${styles.inputField} ${styles.colSpan2}`}>
//                 <CustomInputLabel>Address</CustomInputLabel>
//                 <Controller
//                   name={`${prefix}Address`}
//                   control={control}
//                   render={({ field }) => (
//                     <CustomTextField
//                       {...field}
//                       fullWidth
//                       multiline
//                       rows={2}
//                       variant="outlined"
//                       error={!!errors[`${prefix}Address`]}
//                       helperText={errors[`${prefix}Address`]?.message}
//                     />
//                   )}
//                 />
//               </div>
//               <div className={`${styles.inputField} ${styles.colSpan1}`}>
//                 <CustomInputLabel>City</CustomInputLabel>
//                 <Controller
//                   name={`${prefix}City`}
//                   control={control}
//                   render={({ field }) => (
//                     <CustomTextField
//                       {...field}
//                       fullWidth
//                       variant="outlined"
//                       error={!!errors[`${prefix}City`]}
//                       helperText={errors[`${prefix}City`]?.message}
//                     />
//                   )}
//                 />
//               </div>
//               <div className={`${styles.inputField} ${styles.colSpan1}`}>
//                 <CustomInputLabel>Zip Code</CustomInputLabel>
//                 <Controller
//                   name={`${prefix}Zip`}
//                   control={control}
//                   render={({ field }) => (
//                     <CustomTextField
//                       {...field}
//                       fullWidth
//                       variant="outlined"
//                       error={!!errors[`${prefix}Zip` as keyof typeof errors]}
//                       helperText={errors[`${prefix}Zip` as keyof typeof errors]?.message}
//                     />
//                   )}
//                 />
//               </div>
//             </AccordionDetails>
//           </Accordion>
//         ))}

//         <div className={`${styles.inputField} ${styles.colSpan2} ${styles.flexEnd}`}>
//           <Button size="small" type="submit" variant="contained" color="primary">Mark as completed</Button>
//         </div>
//       </form>
//     </Container>
//   );
// }


'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, MenuItem, FormControl, Container, FormHelperText, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import Styles from '../_components/forms1.module.css';
import formStyles from '../_components/combinedplaybook.module.css';
// import formStyles from '../_components/forms1.module.css';
import { StepData } from '@/app/types/playbook';
import CustomTextField from '@/app/components/forms/customTextField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomSelect from '@/app/components/forms/customSelect';

// Validation schema using Yup
const validationSchema = Yup.object({
  firstName: Yup.string().required('First name is required').min(2, 'First name must be at least 2 characters'),
  lastName: Yup.string().required('Last name is required').min(2, 'Last name must be at least 2 characters'),
  email: Yup.string().email('Invalid email format').required('Email is required'),
  gender: Yup.string().required('Gender is required'),
  course: Yup.string().required('Course is required'),
});

export function PrimaryDetailsForm({ steps, setSteps, step, setActiveStep }: { steps: StepData[], setSteps: React.Dispatch<React.SetStateAction<StepData[]>>, step: number, setActiveStep: React.Dispatch<React.SetStateAction<number>> }) {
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
      course: '',
    },
  });

  const onSubmit = (data: any) => {
    steps[step].status = 'Completed';
    if (steps.length > step + 1) {
      steps[step + 1].status = 'Inprogress';
    }
    setSteps([...steps]);
    setActiveStep(step + 1);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add Student Primary Details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>First Name</CustomInputLabel>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Last Name</CustomInputLabel>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Email</CustomInputLabel>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Gender</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.gender}>
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.gender?.message}</FormHelperText>
          </FormControl>
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-2']}`}>
          <CustomInputLabel>Course</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.course}>
            <Controller
              name="course"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Biology">Biology</MenuItem>
                  <MenuItem value="Physics">Physics</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.course?.message}</FormHelperText>
          </FormControl>
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-2']} ${formStyles.flex} ${formStyles['justify-end']}`}>
          <Button size="small" type="submit" variant="contained" color="primary">
            Mark as completed
          </Button>
        </div>
      </form>
    </Container>
  );
}

// Transport validation schema using Yup
const transportValidationSchema = Yup.object().shape({
  transportMode: Yup.string().required('Transport mode is required'),
  pickupLocation: Yup.string().required('Pickup location is required').min(2, 'Pickup location must be at least 2 characters'),
  dropLocation: Yup.string().required('Drop location is required').min(2, 'Drop location must be at least 2 characters'),
  busNumber: Yup.string().required('Bus number is required').matches(/^[A-Za-z0-9-]+$/, 'Bus number must be alphanumeric'),
  driverName: Yup.string().required('Driver name is required').min(2, 'Driver name must be at least 2 characters'),
});

// TransportDetailsForm
export function TransportDetailsForm({ steps, setSteps, step, setActiveStep }: { steps: StepData[], setSteps: React.Dispatch<React.SetStateAction<StepData[]>>, step: number, setActiveStep: React.Dispatch<React.SetStateAction<number>> }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(transportValidationSchema),
    defaultValues: {
      transportMode: '',
      pickupLocation: '',
      dropLocation: '',
      busNumber: '',
      driverName: '',
    },
  });

  const onSubmit = (data: any) => {
    setActiveStep((prev) => prev + 1);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add Transport Details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Transport Mode</CustomInputLabel>
          <FormControl fullWidth variant="outlined" error={!!errors.transportMode}>
            <Controller
              name="transportMode"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Bus">Bus</MenuItem>
                  <MenuItem value="Van">Van</MenuItem>
                  <MenuItem value="Car">Car</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.transportMode?.message}</FormHelperText>
          </FormControl>
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Pickup Location</CustomInputLabel>
          <Controller
            name="pickupLocation"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.pickupLocation}
                helperText={errors.pickupLocation?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Drop Location</CustomInputLabel>
          <Controller
            name="dropLocation"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.dropLocation}
                helperText={errors.dropLocation?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Bus Number</CustomInputLabel>
          <Controller
            name="busNumber"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.busNumber}
                helperText={errors.busNumber?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
          <CustomInputLabel>Driver Name</CustomInputLabel>
          <Controller
            name="driverName"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                variant="outlined"
                error={!!errors.driverName}
                helperText={errors.driverName?.message}
              />
            )}
          />
        </div>
        <div className={`${formStyles.inputField} ${formStyles['col-span-2']} ${formStyles.flex} ${formStyles['justify-end']}`}>
          <Button size="small" type="submit" variant="contained" color="primary">
            Mark as completed
          </Button>
        </div>
      </form>
    </Container>
  );
}

// ParentDetailsForm
const parentValidationSchema = Yup.object().shape({
  fatherName: Yup.string().required("Father's name is required").min(2, 'Minimum 2 characters'),
  fatherPhone: Yup.string().required("Father's phone is required").matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),
  fatherEmail: Yup.string().required("Father's email is required").email('Enter a valid email'),
  motherName: Yup.string().required("Mother's name is required").min(2, 'Minimum 2 characters'),
  motherPhone: Yup.string().required("Mother's phone is required").matches(/^[0-9]{10}$/, 'Phone must be 10 digits'),
  motherEmail: Yup.string().required("Mother's email is required").email('Enter a valid email'),
});

export function ParentDetailsForm({ steps, setSteps, step, setActiveStep }: { steps: StepData[], setSteps: React.Dispatch<React.SetStateAction<StepData[]>>, step: number, setActiveStep: React.Dispatch<React.SetStateAction<number>> }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(parentValidationSchema),
    defaultValues: {
      fatherName: '',
      fatherPhone: '',
      fatherEmail: '',
      motherName: '',
      motherPhone: '',
      motherEmail: '',
    },
  });

  const onSubmit = (data: any) => {
    setActiveStep((prev) => prev + 1);
  };

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Add Parent Details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Accordion className={formStyles['col-span-2']} style={{ boxShadow: 'none' }} defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '0px' }}>
            <Typography variant="h6">Father's Details</Typography>
          </AccordionSummary>
          <AccordionDetails className={formStyles.form} sx={{ padding: '0px' }}>
            <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
              <CustomInputLabel>Father's Name</CustomInputLabel>
              <Controller
                name="fatherName"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    variant="outlined"
                    error={!!errors.fatherName}
                    helperText={errors.fatherName?.message}
                  />
                )}
              />
            </div>
            <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
              <CustomInputLabel>Father's Phone</CustomInputLabel>
              <Controller
                name="fatherPhone"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    variant="outlined"
                    error={!!errors.fatherPhone}
                    helperText={errors.fatherPhone?.message}
                  />
                )}
              />
            </div>
            <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
              <CustomInputLabel>Father's Email</CustomInputLabel>
              <Controller
                name="fatherEmail"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    variant="outlined"
                    error={!!errors.fatherEmail}
                    helperText={errors.fatherEmail?.message}
                  />
                )}
              />
            </div>
          </AccordionDetails>
        </Accordion>
        <Accordion className={formStyles['col-span-2']} style={{ boxShadow: 'none' }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '0px' }}>
            <Typography variant="h6">Mother's Details</Typography>
          </AccordionSummary>
          <AccordionDetails className={formStyles.form} sx={{ padding: '0px' }}>
            <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
              <CustomInputLabel>Mother's Name</CustomInputLabel>
              <Controller
                name="motherName"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    variant="outlined"
                    error={!!errors.motherName}
                    helperText={errors.motherName?.message}
                  />
                )}
              />
            </div>
            <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
              <CustomInputLabel>Mother's Phone</CustomInputLabel>
              <Controller
                name="motherPhone"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    variant="outlined"
                    error={!!errors.motherPhone}
                    helperText={errors.motherPhone?.message}
                  />
                )}
              />
            </div>
            <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
              <CustomInputLabel>Mother's Email</CustomInputLabel>
              <Controller
                name="motherEmail"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    variant="outlined"
                    error={!!errors.motherEmail}
                    helperText={errors.motherEmail?.message}
                  />
                )}
              />
            </div>
          </AccordionDetails>
        </Accordion>
        <div className={`${formStyles.inputField} ${formStyles['col-span-2']} ${formStyles.flex} ${formStyles['justify-end']}`}>
          <Button size="small" type="submit" variant="contained" color="primary">
            Mark as completed
          </Button>
        </div>
      </form>
    </Container>
  );
}

// CommunicationDetailsForm
const communicationValidationSchema = Yup.object().shape({
  permanentAddress: Yup.string().required('Permanent address is required'),
  permanentCity: Yup.string().required('City is required'),
  permanentZip: Yup.string().required('Zip code is required').matches(/^\d{5,6}$/, 'Enter a valid zip code'),
  currentAddress: Yup.string().required('Current address is required'),
  currentCity: Yup.string().required('City is required'),
  currentZip: Yup.string().required('Zip code is required').matches(/^\d{5,6}$/, 'Enter a valid zip code'),
  guardianAddress: Yup.string().required("Guardian's address is required"),
  guardianCity: Yup.string().required('City is required'),
  guardianZip: Yup.string().required('Zip code is required').matches(/^\d{5,6}$/, 'Enter a valid zip code'),
});

export function CommunicationDetailsForm({ steps, setSteps, step, setActiveStep }: { steps: StepData[], setSteps: React.Dispatch<React.SetStateAction<StepData[]>>, step: number, setActiveStep: React.Dispatch<React.SetStateAction<number>> }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(communicationValidationSchema),
    defaultValues: {
      permanentAddress: '',
      permanentCity: '',
      permanentZip: '',
      currentAddress: '',
      currentCity: '',
      currentZip: '',
      guardianAddress: '',
      guardianCity: '',
      guardianZip: '',
    },
  });

  const onSubmit = (data: any) => {
    setActiveStep((prev) => prev + 1);
  };

  const fields: { label: string; prefix: 'permanent' | 'current' | 'guardian' }[] = [
    { label: 'Permanent Address', prefix: 'permanent' },
    { label: 'Current Address', prefix: 'current' },
    { label: "Guardian's Address", prefix: 'guardian' },
  ];

  return (
    <Container className={formStyles.formContainer}>
      <Typography variant="h4" component="h4" className={formStyles.formTitle}>
        Communication Details
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map(({ label, prefix }) => (
          <Accordion key={prefix} className={formStyles['col-span-2']} style={{ boxShadow: 'none' }} defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ padding: '0px' }}>
              <Typography variant="h6">{label}</Typography>
            </AccordionSummary>
            <AccordionDetails className={formStyles.form}>
              <div className={`${formStyles.inputField} ${formStyles['col-span-2']}`}>
                <CustomInputLabel>Address</CustomInputLabel>
                <Controller
                  name={`${prefix}Address`}
                  control={control}
                  render={({ field }) => (
                    <CustomTextField
                      {...field}
                      fullWidth
                      multiline
                      rows={2}
                      variant="outlined"
                      error={!!errors[`${prefix}Address`]}
                      helperText={errors[`${prefix}Address`]?.message}
                    />
                  )}
                />
              </div>
              <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
                <CustomInputLabel>City</CustomInputLabel>
                <Controller
                  name={`${prefix}City`}
                  control={control}
                  render={({ field }) => (
                    <CustomTextField
                      {...field}
                      fullWidth
                      variant="outlined"
                      error={!!errors[`${prefix}City`]}
                      helperText={errors[`${prefix}City`]?.message}
                    />
                  )}
                />
              </div>
              <div className={`${formStyles.inputField} ${formStyles['col-span-1']}`}>
                <CustomInputLabel>Zip Code</CustomInputLabel>
                <Controller
                  name={`${prefix}Zip`}
                  control={control}
                  render={({ field }) => (
                    <CustomTextField
                      {...field}
                      fullWidth
                      variant="outlined"
                      error={!!errors[`${prefix}Zip`]}
                      helperText={errors[`${prefix}Zip`]?.message}
                    />
                  )}
                />
              </div>
            </AccordionDetails>
          </Accordion>
        ))}
        <div className={`${formStyles.inputField} ${formStyles['col-span-2']} ${formStyles.flex} ${formStyles['justify-end']}`}>
          <Button size="small" type="submit" variant="contained" color="primary">
            Mark as completed
          </Button>
        </div>
      </form>
    </Container>
  );
}


// Repeat the same pattern for TransportDetailsForm, ParentDetailsForm, CommunicationDetailsForm
// Replace all className="..." with className={formStyles.className} or template strings as above