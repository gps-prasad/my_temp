import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Button,
  Container,
  Typography,
  Box,
  IconButton,
  FormHelperText,
} from '@mui/material';
import CustomRichTextEditor from './richTextEditor/editor';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import OutlinedFlagIcon from '@mui/icons-material/OutlinedFlag';
import DeleteIcon from '@mui/icons-material/Delete';
import { MuiChipsInput } from 'mui-chips-input';
import CustomTextField from './forms/customTextField';
import styles from './component11.module.css'; // Import the CSS module

// Validation Schema
const emailValidationSchema = Yup.object({
  to: Yup.array()
    .of(Yup.string().email('Invalid email').required('Email is required'))
    .min(1, 'At least one recipient is required')
    .required('Recipient is required'),
  cc: Yup.array().of(Yup.string().email('Invalid email').required()).notRequired(),
  bcc: Yup.array().of(Yup.string().email('Invalid email').required()).notRequired(),
  importance: Yup.string().optional(),
  subject: Yup.string().required('Subject is required'),
  body: Yup.string().required('Body is required'),
});

export default function EmailForm() {
  const [showBcc, setShowBcc] = useState(false);
  const [showImportance, setShowImportance] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(emailValidationSchema),
    defaultValues: {
      to: [],
      cc: [],
      bcc: [],
      subject: '',
      body: '',
    },
  });

  const onSubmit = (data: any) => {
    console.log('Sending email:', data);
    // Place your send email logic here
  };

  return (
    <Container className={styles.mailFormContainer}>
      <form onSubmit={handleSubmit(onSubmit, (error) => console.log(error))} className={styles.mailForm}>
        {/* TO Field */}
        <Box className={styles.mailInputField}>
          <Typography className={styles.mailTypography}>To</Typography>
          <Controller
            name="to"
            control={control}
            render={({ field }) => (
              <MuiChipsInput
                {...field}
                hideClearAll
                fullWidth
                size="small"
                variant="outlined"
                className={styles.mailChipsInput} // Apply the class for padding adjustment
                value={field.value.length === 0 ? [] : field.value}
                onChange={field.onChange}
                error={!!errors.to}
                helperText={errors.to?.message}
                placeholder="Add recipient emails"
                slotProps={{
                  input: {
                    style: { boxShadow: 'none' },
                    endAdornment: !showBcc && (
                      <IconButton size="small" onClick={() => setShowBcc(true)}>
                        <Typography color='primary' variant="button">BCC</Typography>
                      </IconButton>
                    )
                  }
                }}
              />
            )}
          />
          {errors.to && (
            <FormHelperText error>{errors.to.message}</FormHelperText>
          )}
        </Box>

        {/* CC Field */}
        <Box className={styles.mailInputField}>
          <Typography className={styles.mailTypography}>CC</Typography>
          <Controller
            name="cc"
            control={control}
            render={({ field }) => (
              <MuiChipsInput
                {...field}
                fullWidth
                size="small"
                variant="outlined"
                className={styles.mailChipsInput} // Apply the class for padding adjustment
                value={field.value || []}
                onChange={field.onChange}
                error={!!errors.cc}
                helperText={errors.cc?.message}
                placeholder="Add CC emails"
              />
            )}
          />
        </Box>

        {showBcc && (
          <Box className={styles.mailInputField}>
            <Typography className={styles.mailTypography}>BCC</Typography>
            <Controller
              name="bcc"
              control={control}
              render={({ field }) => (
                <MuiChipsInput
                  {...field}
                  fullWidth
                  size="small"
                  variant="outlined"
                  className={styles.mailChipsInput} // Apply the class for padding adjustment
                  value={field.value || []}
                  onChange={field.onChange}
                  placeholder="Add BCC emails"
                />
              )}
            />
          </Box>
        )}

        {/* Subject Field */}
        <Box className={styles.mailInputField}>
          <Typography className={styles.mailTypography}>Subject</Typography>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <CustomTextField
                {...field}
                fullWidth
                size="small"
                variant="outlined"
                error={!!errors.subject}
                helperText={errors.subject?.message}
                placeholder="Enter subject ..."
                className={styles.mailCustomTextField} // Apply the class for padding adjustment
                slotProps={{
                  input: {
                    style: { boxShadow: 'none' },
                    endAdornment: !showImportance && (
                      <IconButton size="small" onClick={() => setShowImportance(true)}>
                        <OutlinedFlagIcon color='primary' />
                      </IconButton>
                    )
                  }
                }}
              />
            )}
          />
        </Box>

        {showImportance && (
          <Box className={styles.mailInputField}>
            <Typography className={styles.mailTypography}>Importance</Typography>
            <Controller
              name="importance"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  fullWidth
                  size="small"
                  variant="outlined"
                  error={!!errors.importance} // Corrected error prop
                  helperText={errors.importance?.message} // Corrected helperText prop
                  placeholder="Enter importance ..."
                  className={styles.mailCustomTextField} // Apply the class for padding adjustment
                />
              )}
            />
          </Box>
        )}

        {/* Body Field */}
        <Box className={styles.mailInputField}>
          <Typography className={styles.mailTypography} pt={1}>Body</Typography>
          <Controller
            name="body"
            control={control}
            render={({ field }) => (
              <CustomRichTextEditor
                rows={10}
                placeholder='Compose your mail here'
                value={field.value}
                enableMenuBar={true}
                onChange={field.onChange}
              />
            )}
          />
        </Box>

        {/* Submit Button */}
        <Box mt={2} className={styles.mailActionButtons}>
          <IconButton color="primary">
            <DeleteIcon fontSize='small' />
          </IconButton>
          <Box className={styles.mailRightActionButtons}>
            <IconButton color='primary' component="label">
              <AttachFileIcon fontSize='small' />
              <input hidden type="file" />
            </IconButton>
            <Button size='small' type="submit" variant="contained" color="primary">
              Send email
            </Button>
          </Box>
        </Box>
      </form>
    </Container>
  );
}
