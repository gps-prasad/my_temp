// import React from 'react';
// import { useForm, useFieldArray, Controller } from 'react-hook-form';
// import * as Yup from 'yup';
// import { yupResolver } from '@hookform/resolvers/yup';
// import {
//   TextField, Button, MenuItem, Select, InputLabel,
//   FormControl, Container, FormHelperText, Typography, Box
// } from '@mui/material';

// // Validation schema
// const validationSchema = Yup.object().shape({
//   columnLabel: Yup.string().required('Column Label is required').min(2, 'Must be at least 2 characters'),
//   type: Yup.string().required('Type is required'),
//   maxLength: Yup.number()
//     .typeError('Max Length must be a number')
//     .positive('Must be a positive number')
//     .required('Max Length is required'),
//   defaultValue: Yup.string(),
//   display: Yup.string().required('Display selection is required'),
//   columnWidth: Yup.number()
//     .typeError('Column Width must be a number')
//     .positive('Must be a positive number')
//     .required('Column Width is required'),
//   choices: Yup.array()
//     .of(
//       Yup.object().shape({
//         label: Yup.string().required('Label is required'),
//         value: Yup.string().required('Value is required'),
//         isActive: Yup.boolean().required('isActive is required'),
//       })
//     )
//     .min(1, 'At least one choice is required'),
// });

// export default function DropdownDesignerForm() {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       columnLabel: '',
//       type: '',
//       maxLength: 0,
//       defaultValue: '',
//       display: '',
//       columnWidth: 0,
//       choices: [{ label: '', value: '', isActive: true }],
//     },
//     resolver: yupResolver(validationSchema),
//   });

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: 'choices',
//   });

//   const onSubmit = (data: any) => {
//     console.log('Validated Data:', data);
//   };

//   return (
//     <Container className="formContainer">
//       <Typography variant="h5" mb={2}>Dropdown Designer</Typography>
//       <form onSubmit={handleSubmit(onSubmit)} className="form">

//         {/* Column Label */}
//         <div className="input-field">
//           <CustomInputLabel>Column Label</CustomInputLabel>
//           <Controller
//             name="columnLabel"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 fullWidth
//                 size="small"
//                 error={!!errors.columnLabel}
//                 helperText={errors.columnLabel?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Type */}
//         <div className="input-field">
//           <CustomInputLabel>Type</CustomInputLabel>
//           <FormControl fullWidth size="small" error={!!errors.type}>
//             <Controller
//               name="type"
//               control={control}
//               render={({ field }) => (
//                 <Select {...field}>
//                   <MenuItem value="text">Text</MenuItem>
//                   <MenuItem value="dropdown">Dropdown</MenuItem>
//                   <MenuItem value="number">Number</MenuItem>
//                 </Select>
//               )}
//             />
//             <FormHelperText>{errors.type?.message}</FormHelperText>
//           </FormControl>
//         </div>

//         {/* Max Length */}
//         <div className="input-field">
//           <CustomInputLabel>Max Length</CustomInputLabel>
//           <Controller
//             name="maxLength"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 fullWidth
//                 size="small"
//                 type="number"
//                 error={!!errors.maxLength}
//                 helperText={errors.maxLength?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Default Value */}
//         <div className="input-field">
//           <CustomInputLabel>Default Value</CustomInputLabel>
//           <Controller
//             name="defaultValue"
//             control={control}
//             render={({ field }) => (
//               <TextField {...field} fullWidth size="small" />
//             )}
//           />
//         </div>

//         {/* Display */}
//         <div className="input-field">
//           <CustomInputLabel>Display</CustomInputLabel>
//           <FormControl fullWidth size="small" error={!!errors.display}>
//             <Controller
//               name="display"
//               control={control}
//               render={({ field }) => (
//                 <Select {...field}>
//                   <MenuItem value="true">True</MenuItem>
//                   <MenuItem value="false">False</MenuItem>
//                 </Select>
//               )}
//             />
//             <FormHelperText>{errors.display?.message}</FormHelperText>
//           </FormControl>
//         </div>

//         {/* Column Width */}
//         <div className="input-field">
//           <CustomInputLabel>Column Width</CustomInputLabel>
//           <Controller
//             name="columnWidth"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 {...field}
//                 fullWidth
//                 size="small"
//                 type="number"
//                 error={!!errors.columnWidth}
//                 helperText={errors.columnWidth?.message}
//               />
//             )}
//           />
//         </div>

//         {/* Choices Section */}
//         <div className='col-span-2 w-[100%]'>
//         <Typography variant="h6" mt={3}>Choices</Typography>
//         {fields.map((choice, index) => (
//           <Box key={choice.id} display="flex" justifyContent={"space-between"} gap={2} mt={1} alignItems="center">
//             <div className="input-field flex-1">
//               <CustomInputLabel>Label</CustomInputLabel>
//               <Controller
//                 name={`choices.${index}.label`}
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     size="small"
//                     className='w-[100%]'
//                     error={!!errors.choices?.[index]?.label}
//                     helperText={errors.choices?.[index]?.label?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field flex-1">
//               <CustomInputLabel>Value</CustomInputLabel>
//               <Controller
//                 name={`choices.${index}.value`}
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     size="small"
//                     className='w-[100%]'
//                     error={!!errors.choices?.[index]?.value}
//                     helperText={errors.choices?.[index]?.value?.message}
//                   />
//                 )}
//               />
//             </div>

//             <div className="input-field flex-1">
//               <CustomInputLabel>Active</CustomInputLabel>
//               <FormControl className='w-[100%]' size="small" error={!!errors.choices?.[index]?.isActive}>
//                 <Controller
//                   name={`choices.${index}.isActive`}
//                   control={control}
//                   render={({ field }) => (
//                     <Select {...field}>
//                       <MenuItem value={"true"}>True</MenuItem>
//                       <MenuItem value={"false"}>False</MenuItem>
//                     </Select>
//                   )}
//                 />
//                 {/* <FormHelperText>{errors.choices?.[index]?.isActive?.message}</FormHelperText> */}
//               </FormControl>
//             </div>
            
//             <Button variant="outlined" className='self-end' color="error" onClick={() => remove(index)}>
//               Remove
//             </Button>
//           </Box>
//         ))}
        
//         <div className="">
//         <Button
//           variant="outlined"
//           onClick={() => append({ label: '', value: '', isActive: true })}
//           sx={{ mt: 2 }}
//         >
//           Add Choice
//         </Button>
//         </div>
//         </div>
//         <div className="input-field col-span-2">
//           <Button type="submit" variant="contained" fullWidth sx={{ mt: 4 }}>
//             Save Field
//           </Button>
//         </div>
//       </form>
//     </Container>
//   );
// }


import React from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  TextField, Button, MenuItem, Select,
  FormControl, Container, FormHelperText, Typography, Box
} from '@mui/material';
import { columnFieldSchema, ColumnFieldSchemaType } from '@/app/types/tableDesigner';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import CustomSelect from '@/app/components/forms/customSelect';

export default function DropdownDesignerForm({modalFields,formRef}:{modalFields:ColumnFieldSchemaType | undefined,formRef:React.RefObject<HTMLFormElement | null>}) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      columnLabel: modalFields?.columnLabel || "",
      type: modalFields?.type || "String",
      maxLength: modalFields?.maxLength,
      defaultValue: modalFields?.defaultValue,
      display: modalFields?.display || "true",
      choices: modalFields?.choices,
      minValue: modalFields?.minValue,
      maxValue: modalFields?.maxValue,
      includeTime: modalFields?.includeTime,
      required: modalFields?.required,
    },
    resolver: yupResolver(columnFieldSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'choices',
  });

  const selectedType = watch('type');

  const onSubmit = (data: any) => {
    console.log('Validated Data:', data);
  };

  return (
    <Container className="formContainer">
      <Typography variant="h5" mb={2}>Field Designer</Typography>
      <form ref={formRef} onSubmit={handleSubmit(onSubmit,(err)=>console.log(err))} className="form">

        {/* Column Label */}
        <div className="input-field">
          <CustomInputLabel>Column Label</CustomInputLabel>
          <Controller
            name="columnLabel"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                size="small"
                error={!!errors.columnLabel}
                helperText={errors.columnLabel?.message}
              />
            )}
          />
        </div>

        {/* Type */}
        <div className="input-field">
          <CustomInputLabel>Type</CustomInputLabel>
          <FormControl fullWidth size="small" error={!!errors.type}>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="String">String</MenuItem>
                  <MenuItem value="Integer">Integer</MenuItem>
                  <MenuItem value="Decimal">Decimal</MenuItem>
                  <MenuItem value="Date">Date</MenuItem>
                  <MenuItem value="Date/Time">Date/Time</MenuItem>
                  <MenuItem value="True/False">True/False</MenuItem>
                  <MenuItem value="Email">Email</MenuItem>
                  <MenuItem value="Phone">Phone</MenuItem>
                  <MenuItem value="Choice">Choice</MenuItem>
                  <MenuItem value="URL">URL</MenuItem>
                  <MenuItem value="Duration">Duration</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.type?.message}</FormHelperText>
          </FormControl>
        </div>

        
        {['String', 'Email', 'Phone', 'URL'].includes(selectedType || "") && (
          <div className="input-field">
            <CustomInputLabel>Max Length</CustomInputLabel>
            <Controller
              name="maxLength"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  size="small"
                  type="number"
                  error={!!errors.maxLength}
                  helperText={errors.maxLength?.message}
                />
              )}
            />
          </div>
        )}

        {/* Min/Max for Integer and Decimal */}
        {['Integer', 'Decimal'].includes(selectedType || "") && (
          <>
            <div className="input-field">
              <CustomInputLabel>Min Value</CustomInputLabel>
              <Controller
                name="minValue"
                control={control}
                render={({ field }) => (
                  <TextField {...field} type="number" fullWidth size="small" />
                )}
              />
            </div>
            <div className="input-field">
              <CustomInputLabel>Max Value</CustomInputLabel>
              <Controller
                name="maxValue"
                control={control}
                render={({ field }) => (
                  <TextField {...field} type="number" fullWidth size="small" />
                )}
              />
            </div>
          </>
        )}

        {/* Include Time for Date */}
        {selectedType === 'Date' && (
          <div className="input-field">
            <CustomInputLabel>Include Time</CustomInputLabel>
            <FormControl fullWidth size="small">
              <Controller
                name="includeTime"
                control={control}
                render={({ field }) => (
                  <CustomSelect {...field}>
                    <MenuItem value="true">Yes</MenuItem>
                    <MenuItem value="false">No</MenuItem>
                  </CustomSelect>
                )}
              />
            </FormControl>
          </div>
        )}

        {/* Default Value */}
        <div className="input-field">
          <CustomInputLabel>Default Value</CustomInputLabel>
          <Controller
            name="defaultValue"
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth size="small" />
            )}
          />
        </div>

        {/* Display */}
        <div className="input-field">
          <CustomInputLabel>Display</CustomInputLabel>
          <FormControl fullWidth size="small" error={!!errors.display}>
            <Controller
              name="display"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="true">True</MenuItem>
                  <MenuItem value="false">False</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.display?.message}</FormHelperText>
          </FormControl>
        </div>

        {/* Required Field */}
        <div className="input-field">
          <CustomInputLabel>Required</CustomInputLabel>
          <FormControl fullWidth size="small">
            <Controller
              name="required"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value={"true"}>True</MenuItem>
                  <MenuItem value={"false"}>False</MenuItem>
                </CustomSelect>
              )}
            />
          </FormControl>
        </div>

        {/* Choices Section for 'Choice' Type */}
        {selectedType === 'Choice' && (
          <div className="col-span-2 w-[100%]">
            <Typography variant="h6" mt={3}>Choices</Typography>
            {fields.map((choice, index) => (
              <Box key={choice.id} display="flex" gap={2} mt={1} alignItems="center">
                <div className="input-field flex-1">
                  <CustomInputLabel>Label</CustomInputLabel>
                  <Controller
                    name={`choices.${index}.label`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        size="small"
                        className='w-[100%]'
                        error={!!errors.choices?.[index]?.label}
                        helperText={errors.choices?.[index]?.label?.message}
                      />
                    )}
                  />
                </div>

                <div className="input-field flex-1">
                  <CustomInputLabel>Value</CustomInputLabel>
                  <Controller
                    name={`choices.${index}.value`}
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        size="small"
                        className='w-[100%]'
                        error={!!errors.choices?.[index]?.value}
                        helperText={errors.choices?.[index]?.value?.message}
                      />
                    )}
                  />
                </div>

                <div className="input-field flex-1">
                  <CustomInputLabel>Active</CustomInputLabel>
                  <FormControl className='w-[100%]' size="small">
                    <Controller
                      name={`choices.${index}.isActive`}
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field}>
                          <MenuItem value={"true"}>True</MenuItem>
                          <MenuItem value={"false"}>False</MenuItem>
                        </CustomSelect>
                      )}
                    />
                  </FormControl>
                </div>

                <Button variant="outlined" className='self-end' size='small' color="error" onClick={() => remove(index)}>
                  Remove
                </Button>
              </Box>
            ))}

            <Button
              variant="outlined"
              onClick={() => append({ label: '', value: '', isActive: true })}
              sx={{ mt: 2 }}
            >
              Add Choice
            </Button>
          </div>
        )}

        {/* Submit Button */}
        <div className="input-field col-span-2">
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 4 }}>
            Save Field
          </Button>
        </div>
      </form>
    </Container>
  );
}
