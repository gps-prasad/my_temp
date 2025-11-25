'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import DynamicForm from '../dynamicForm';
import { uiActionFormFieldsData } from './_constants';

const validationSchema = Yup.object({
  name: Yup.string().required('Action name is required'),
  table: Yup.string().required('Table is required'),
  order: Yup.number().required('Order is required'),
  actionName: Yup.string().required('System action name is required'),
  application: Yup.string().required('Application is required'),
  formButton: Yup.boolean(),
  formContextMenu: Yup.boolean(),
  formLink: Yup.boolean(),
  buttonStyle: Yup.string().required('Button style is required'),
  buttonColor: Yup.string().required('Button color is required'),
  active: Yup.boolean(),
  client: Yup.boolean(),
  condition: Yup.string().required('Condition is required'),
  onClick: Yup.string().required('OnClick function is required'),
  script: Yup.string().required('Script is required'),
});

type FormFields = Yup.InferType<typeof validationSchema>;

export default function UIActionForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      name: '',
      table: '',
      order: 100,
      actionName: '',
      application: 'Global',
      formButton: true,
      formContextMenu: false,
      formLink: false,
      buttonStyle: 'outlined',
      buttonColor: 'error',
      active: true,
      client: true,
      condition: '',
      onClick: '',
      script: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('UI Action Submitted', data);
  };

  return (
    <DynamicForm formData={uiActionFormFieldsData} />
    // <Container className={formStyles.formContainer}>
    //   <Typography variant="h4" component="h4" className={formStyles.formTitle}>
    //     Create UI Action
    //   </Typography>
    //   <form onSubmit={handleSubmit(onSubmit)} className={formStyles.form}>

    //     {/* General Fields */}
    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <CustomInputLabel>Action Name (Label)</CustomInputLabel>
    //       <Controller
    //         name="name"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             error={!!errors.name}
    //             helperText={errors.name?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Table</CustomInputLabel>
    //       <Controller
    //         name="table"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             error={!!errors.table}
    //             helperText={errors.table?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Order</CustomInputLabel>
    //       <Controller
    //         name="order"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             type="number"
    //             fullWidth
    //             error={!!errors.order}
    //             helperText={errors.order?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>System Action Name</CustomInputLabel>
    //       <Controller
    //         name="actionName"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             error={!!errors.actionName}
    //             helperText={errors.actionName?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Application</CustomInputLabel>
    //       <Controller
    //         name="application"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomSelect {...field}>
    //             <MenuItem value="Global">Global</MenuItem>
    //             <MenuItem value="Scoped">Scoped</MenuItem>
    //           </CustomSelect>
    //         )}
    //       />
    //     </div>

    //     {/* Placement Options */}
    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <Typography variant="subtitle1">Where should this UI Action appear?</Typography>
    //       {['formButton', 'formContextMenu', 'formLink'].map((name) => (
    //         <Controller
    //           key={name}
    //           name={name as keyof FormFields}
    //           control={control}
    //           render={({ field }) => (
    //             <FormControlLabel
    //               control={<Checkbox {...field} checked={field.value as boolean} />}
    //               label={name}
    //             />
    //           )}
    //         />
    //       ))}
    //     </div>

    //     {/* Appearance */}
    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Button Style</CustomInputLabel>
    //       <Controller
    //         name="buttonStyle"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomSelect {...field}>
    //             <MenuItem value="contained">Contained</MenuItem>
    //             <MenuItem value="outlined">Outlined</MenuItem>
    //             <MenuItem value="text">Text</MenuItem>
    //           </CustomSelect>
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-1`}>
    //       <CustomInputLabel>Button Color</CustomInputLabel>
    //       <Controller
    //         name="buttonColor"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomSelect {...field}>
    //             <MenuItem value="primary">Primary</MenuItem>
    //             <MenuItem value="secondary">Secondary</MenuItem>
    //             <MenuItem value="error">Error</MenuItem>
    //             <MenuItem value="warning">Warning</MenuItem>
    //           </CustomSelect>
    //         )}
    //       />
    //     </div>

    //     {/* Behavior Flags */}
    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <Typography variant="subtitle1">Behavior Flags</Typography>
    //       {['active', 'client'].map((name) => (
    //         <Controller
    //           key={name}
    //           name={name as keyof FormFields}
    //           control={control}
    //           render={({ field }) => (
    //             <FormControlLabel
    //               control={<Checkbox {...field} checked={field.value as boolean} />}
    //               label={name}
    //             />
    //           )}
    //         />
    //       ))}
    //     </div>

    //     {/* Logic: condition, onClick, script */}
    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <CustomInputLabel>Condition (Server)</CustomInputLabel>
    //       <Controller
    //         name="condition"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             multiline
    //             error={!!errors.condition}
    //             helperText={errors.condition?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <CustomInputLabel>onClick Function (Client)</CustomInputLabel>
    //       <Controller
    //         name="onClick"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField
    //             {...field}
    //             fullWidth
    //             multiline
    //             error={!!errors.onClick}
    //             helperText={errors.onClick?.message}
    //           />
    //         )}
    //       />
    //     </div>

    //     <div className={`${formStyles.inputField} col-span-2`}>
    //       <CustomInputLabel>Script (Server-side Script)</CustomInputLabel>
    //       <Controller
    //         name="script"
    //         control={control}
    //         render={({ field }) => (
    //           <CustomTextField {...field} fullWidth multiline minRows={4} />
    //         )}
    //       />
    //     </div>

    //     {/* Submit */}
    //     <div className={`${formStyles.inputField} col-span-2 flex justify-end`}>
    //       <Button type="submit" variant="contained" color="primary">
    //         Save UI Action
    //       </Button>
    //     </div>
    //   </form>
    // </Container>
  );
}
