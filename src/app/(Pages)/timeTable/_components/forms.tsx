// 'use client';

// import React from 'react';
// import { useForm, Controller, FieldErrors } from 'react-hook-form';
// import * as Yup from 'yup';
// import { yupResolver } from '@hookform/resolvers/yup';
// import {
//   Button,
//   Container,
//   MenuItem,
//   FormControl,
//   Typography,
//   Divider,
//   Box,
//   FormHelperText,
// } from '@mui/material';

// import CustomTextField from '@/app/components/forms/customTextField';
// import CustomSelect from '@/app/components/forms/customSelect';
// import CustomInputLabel from '@/app/components/forms/customInputLabel';
// import formStyles from '@/app/styles/forms.module.css';
// import { useToastContext } from '@/app/lib/contextProviders/toastContext';
// // import styles from './LearningJourneyForm.module.css';
// import styles from './combinedtimetable.module.css'

// const learningJourneySchema = Yup.object({
//   className: Yup.string().required('Class'),
//   section: Yup.string().required('Section'),
//   subject: Yup.string().required('Subject'),
//   chapter: Yup.string().required('Chapter'),
//   learningObjective: Yup.string(),
//   topic: Yup.string().required('Topic'),
//   activities: Yup.string(),
//   engagement: Yup.string().required('Student engagement'),
//   classNotes: Yup.string(),
//   homework: Yup.string().required('Homework task'),
//   dueDate: Yup.date().required('Due date'),
//   submissionStatus: Yup.string().required('Submission status'),
//   homeworkNotes: Yup.string(),
// });

// export default function LearningJourneyForm(data:any) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(learningJourneySchema),
//     defaultValues: {
//       className: '',
//       section: '',
//       subject: '',
//       chapter: '',
//       learningObjective: '',
//       topic: '',
//       activities: '',
//       engagement: '',
//       classNotes: '',
//       homework: '',
//       dueDate: new Date(),
//       submissionStatus: '',
//       homeworkNotes: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Learning Journey Submitted', data);
//   };

//   return (
//     <Container maxWidth="sm" className={styles.container}>
//       <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Class</CustomInputLabel>
//           <Controller
//             name="className"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Section</CustomInputLabel>
//           <Controller
//             name="section"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Subject</CustomInputLabel>
//           <Controller
//             name="subject"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Chapter</CustomInputLabel>
//           <FormControl fullWidth error={!!errors.chapter}>
//             <Controller
//               name="chapter"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Option 1">Option 1</MenuItem>
//                   <MenuItem value="Option 2">Option 2</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.chapter?.message}</FormHelperText>
//           </FormControl>
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Learning objective</CustomInputLabel>
//           <Controller
//             name="learningObjective"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Divider className={styles.divider} />
//         <Typography variant="h6" className={styles.sectionTitle}>
//           In-class exploration
//         </Typography>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Topic*</CustomInputLabel>
//           <Controller
//             name="topic"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 error={!!errors.topic}
//                 helperText={errors.topic?.message}
//               />
//             )}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Activities conducted</CustomInputLabel>
//           <Controller
//             name="activities"
//             control={control}
//             render={({ field }) => <CustomTextField {...field} fullWidth />}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Student engagement</CustomInputLabel>
//           <FormControl fullWidth error={!!errors.engagement}>
//             <Controller
//               name="engagement"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Engaged">Engaged</MenuItem>
//                   <MenuItem value="Neutral">Neutral</MenuItem>
//                   <MenuItem value="Struggled">Struggled</MenuItem>
//                   <MenuItem value="Disconnected">Disconnected</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.engagement?.message}</FormHelperText>
//           </FormControl>
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Teacher notes</CustomInputLabel>
//           <Controller
//             name="classNotes"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth multiline rows={3} />
//             )}
//           />
//         </Box>

//         <Divider className={styles.divider} />
//         <Typography variant="h6" className={styles.sectionTitle}>
//           Independent exploration
//         </Typography>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Homework task*</CustomInputLabel>
//           <Controller
//             name="homework"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 error={!!errors.homework}
//                 helperText={errors.homework?.message}
//               />
//             )}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Due date*</CustomInputLabel>
//           <Controller
//             name="dueDate"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 type="date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//                 error={!!errors.dueDate}
//                 helperText={errors.dueDate?.message}
//               />
//             )}
//           />
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Submission status</CustomInputLabel>
//           <FormControl fullWidth error={!!errors.submissionStatus}>
//             <Controller
//               name="submissionStatus"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Not Submitted">Not submitted</MenuItem>
//                   <MenuItem value="Submitted">Submitted</MenuItem>
//                   <MenuItem value="Needs Review">Needs Review</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.submissionStatus?.message}</FormHelperText>
//           </FormControl>
//         </Box>

//         <Box className={styles.fieldSpacing}>
//           <CustomInputLabel>Teacher notes</CustomInputLabel>
//           <Controller
//             name="homeworkNotes"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth multiline rows={3} />
//             )}
//           />
//         </Box>

//         <Box style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
//           <Button type="submit" variant="contained" color="primary">
//             Submit
//           </Button>
//         </Box>
//       </form>
//     </Container>
//   );
// }


// 'use client';

// import React from 'react';
// import { useForm, Controller, FieldErrors } from 'react-hook-form';
// import * as Yup from 'yup';
// import { yupResolver } from '@hookform/resolvers/yup';
// import {
//   Button,
//   Container,
//   MenuItem,
//   FormControl,
//   Typography,
//   Divider,
//   Box,
//   FormHelperText,
// } from '@mui/material';

// import CustomTextField from '@/app/components/forms/customTextField';
// import CustomSelect from '@/app/components/forms/customSelect';
// import CustomInputLabel from '@/app/components/forms/customInputLabel';
// import formStyles from '@/app/styles/forms.module.css';
// import { useToastContext } from '@/app/lib/contextProviders/toastContext';
// // import styles from './LearningJourneyForm.module.css';
// import styles from './combinedtimetable.module.css'

// const learningJourneySchema = Yup.object({
//   className: Yup.string().required('Class'),
//   section: Yup.string().required('Section'),
//   subject: Yup.string().required('Subject'),
//   chapter: Yup.string().required('Chapter'),
//   learningObjective: Yup.string(),
//   topic: Yup.string().required('Topic'),
//   activities: Yup.string(),
//   engagement: Yup.string().required('Student engagement'),
//   classNotes: Yup.string(),
//   homework: Yup.string().required('Homework task'),
//   dueDate: Yup.date().required('Due date'),
//   submissionStatus: Yup.string().required('Submission status'),
//   homeworkNotes: Yup.string(),
// });

// export default function LearningJourneyForm(data:any) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(learningJourneySchema),
//     defaultValues: {
//       className: '',
//       section: '',
//       subject: '',
//       chapter: '',
//       learningObjective: '',
//       topic: '',
//       activities: '',
//       engagement: '',
//       classNotes: '',
//       homework: '',
//       dueDate: new Date(),
//       submissionStatus: '',
//       homeworkNotes: '',
//     },
//   });

//   const onSubmit = (data: any) => {
//     console.log('Learning Journey Submitted', data);
//   };

//   return (
//     <Container maxWidth="sm" className={styles.lrjcontainer}>
//       <form onSubmit={handleSubmit(onSubmit)} className={styles.lrjform}>
//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Class</CustomInputLabel>
//           <Controller
//             name="className"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Section</CustomInputLabel>
//           <Controller
//             name="section"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Subject</CustomInputLabel>
//           <Controller
//             name="subject"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Chapter</CustomInputLabel>
//           <FormControl fullWidth error={!!errors.chapter}>
//             <Controller
//               name="chapter"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Option 1">Option 1</MenuItem>
//                   <MenuItem value="Option 2">Option 2</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.chapter?.message}</FormHelperText>
//           </FormControl>
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Learning objective</CustomInputLabel>
//           <Controller
//             name="learningObjective"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
//             )}
//           />
//         </Box>

//         <Divider className={styles.lrjdivider} />
//         <Typography variant="h6" className={styles.lrjsectionTitle}>
//           In-class exploration
//         </Typography>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Topic*</CustomInputLabel>
//           <Controller
//             name="topic"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 error={!!errors.topic}
//                 helperText={errors.topic?.message}
//               />
//             )}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Activities conducted</CustomInputLabel>
//           <Controller
//             name="activities"
//             control={control}
//             render={({ field }) => <CustomTextField {...field} fullWidth />}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Student engagement</CustomInputLabel>
//           <FormControl fullWidth error={!!errors.engagement}>
//             <Controller
//               name="engagement"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Engaged">Engaged</MenuItem>
//                   <MenuItem value="Neutral">Neutral</MenuItem>
//                   <MenuItem value="Struggled">Struggled</MenuItem>
//                   <MenuItem value="Disconnected">Disconnected</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.engagement?.message}</FormHelperText>
//           </FormControl>
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Teacher notes</CustomInputLabel>
//           <Controller
//             name="classNotes"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth multiline rows={3} />
//             )}
//           />
//         </Box>

//         <Divider className={styles.lrjdivider} />
//         <Typography variant="h6" className={styles.lrjsectionTitle}>
//           Independent exploration
//         </Typography>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Homework task*</CustomInputLabel>
//           <Controller
//             name="homework"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 fullWidth
//                 error={!!errors.homework}
//                 helperText={errors.homework?.message}
//               />
//             )}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Due date*</CustomInputLabel>
//           <Controller
//             name="dueDate"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField
//                 {...field}
//                 type="date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//                 error={!!errors.dueDate}
//                 helperText={errors.dueDate?.message}
//               />
//             )}
//           />
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Submission status</CustomInputLabel>
//           <FormControl fullWidth error={!!errors.submissionStatus}>
//             <Controller
//               name="submissionStatus"
//               control={control}
//               render={({ field }) => (
//                 <CustomSelect {...field}>
//                   <MenuItem value="Not Submitted">Not submitted</MenuItem>
//                   <MenuItem value="Submitted">Submitted</MenuItem>
//                   <MenuItem value="Needs Review">Needs Review</MenuItem>
//                 </CustomSelect>
//               )}
//             />
//             <FormHelperText>{errors.submissionStatus?.message}</FormHelperText>
//           </FormControl>
//         </Box>

//         <Box className={styles.lrjfieldSpacing}>
//           <CustomInputLabel>Teacher notes</CustomInputLabel>
//           <Controller
//             name="homeworkNotes"
//             control={control}
//             render={({ field }) => (
//               <CustomTextField {...field} fullWidth multiline rows={3} />
//             )}
//           />
//         </Box>

//         <Box style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
//           <Button type="submit" variant="contained" color="primary">
//             Submit
//           </Button>
//         </Box>
//       </form>
//     </Container>
//   );
// }


'use client';

import React from 'react';
import { useForm, Controller, FieldErrors } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Button,
  Container,
  MenuItem,
  FormControl,
  Typography,
  Divider,
  Box,
  FormHelperText,
} from '@mui/material';

import CustomTextField from '@/app/components/forms/customTextField';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import formStyles from '@/app/styles/forms.module.css';
import { useToastContext } from '@/app/lib/contextProviders/toastContext';
// import styles from './LearningJourneyForm.module.css';
import styles from './combinedtimetable.module.css'
import { formatDate } from '@/app/utils/dateUtils';

const learningJourneySchema = Yup.object({
  className: Yup.string().required('Class'),
  section: Yup.string().required('Section'),
  subject: Yup.string().required('Subject'),
  chapter: Yup.string().required('Chapter'),
  learningObjective: Yup.string(),
  topic: Yup.string().required('Topic'),
  activities: Yup.string(),
  engagement: Yup.string().required('Student engagement'),
  classNotes: Yup.string(),
  homework: Yup.string().required('Homework task'),
  dueDate: Yup.string().required('Due date'),
  submissionStatus: Yup.string().required('Submission status'),
  homeworkNotes: Yup.string(),
});

export default function LearningJourneyForm(data:any) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(learningJourneySchema),
    defaultValues: {
      className: '',
      section: '',
      subject: '',
      chapter: '',
      learningObjective: '',
      topic: '',
      activities: '',
      engagement: '',
      classNotes: '',
      homework: '',
      dueDate: formatDate(new Date()),
      submissionStatus: '',
      homeworkNotes: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Learning Journey Submitted', data);
  };

  return (
    <Container maxWidth="sm" className={styles.lrjcontainer}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.lrjform}>
        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Class</CustomInputLabel>
          <Controller
            name="className"
            control={control}
            render={({ field }) => (
              <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
            )}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Section</CustomInputLabel>
          <Controller
            name="section"
            control={control}
            render={({ field }) => (
              <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
            )}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Subject</CustomInputLabel>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
            )}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Chapter</CustomInputLabel>
          <FormControl fullWidth error={!!errors.chapter}>
            <Controller
              name="chapter"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Option 1">Option 1</MenuItem>
                  <MenuItem value="Option 2">Option 2</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.chapter?.message}</FormHelperText>
          </FormControl>
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Learning objective</CustomInputLabel>
          <Controller
            name="learningObjective"
            control={control}
            render={({ field }) => (
              <CustomTextField {...field} fullWidth InputProps={{ readOnly: true }} />
            )}
          />
        </Box>

        <Divider className={styles.lrjdivider} />
        <Typography variant="h6" className={styles.lrjsectionTitle}>
          In-class exploration
        </Typography>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Topic*</CustomInputLabel>
          <Controller
            name="topic"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.topic}
                helperText={errors.topic?.message}
              />
            )}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Activities conducted</CustomInputLabel>
          <Controller
            name="activities"
            control={control}
            render={({ field }) => <CustomTextField {...field} fullWidth />}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Student engagement</CustomInputLabel>
          <FormControl fullWidth error={!!errors.engagement}>
            <Controller
              name="engagement"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Engaged">Engaged</MenuItem>
                  <MenuItem value="Neutral">Neutral</MenuItem>
                  <MenuItem value="Struggled">Struggled</MenuItem>
                  <MenuItem value="Disconnected">Disconnected</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.engagement?.message}</FormHelperText>
          </FormControl>
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Teacher notes</CustomInputLabel>
          <Controller
            name="classNotes"
            control={control}
            render={({ field }) => (
              <CustomTextField {...field} fullWidth multiline rows={3} />
            )}
          />
        </Box>

        <Divider className={styles.lrjdivider} />
        <Typography variant="h6" className={styles.lrjsectionTitle}>
          Independent exploration
        </Typography>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Homework task*</CustomInputLabel>
          <Controller
            name="homework"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                error={!!errors.homework}
                helperText={errors.homework?.message}
              />
            )}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Due date*</CustomInputLabel>
          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                error={!!errors.dueDate}
                helperText={errors.dueDate?.message}
              />
            )}
          />
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Submission status</CustomInputLabel>
          <FormControl fullWidth error={!!errors.submissionStatus}>
            <Controller
              name="submissionStatus"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field}>
                  <MenuItem value="Not Submitted">Not submitted</MenuItem>
                  <MenuItem value="Submitted">Submitted</MenuItem>
                  <MenuItem value="Needs Review">Needs Review</MenuItem>
                </CustomSelect>
              )}
            />
            <FormHelperText>{errors.submissionStatus?.message}</FormHelperText>
          </FormControl>
        </Box>

        <Box className={styles.lrjfieldSpacing}>
          <CustomInputLabel>Teacher notes</CustomInputLabel>
          <Controller
            name="homeworkNotes"
            control={control}
            render={({ field }) => (
              <CustomTextField {...field} fullWidth multiline rows={3} />
            )}
          />
        </Box>

        <Box style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </form>
    </Container>
  );
}