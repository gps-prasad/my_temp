'use client';

import React, { useState } from 'react';
import {
  Controller,
  Control,
  FieldErrors,
  UseFormWatch,
  UseFieldArrayUpdate,
} from 'react-hook-form';
import {
  Button,
  FormControlLabel,
  Checkbox,
  InputBase,
  IconButton,
  Radio,
  RadioGroup,
  Dialog,
  DialogTitle,
  DialogActions,
} from '@mui/material';
import formStyles from '@/app/styles/forms.module.css';
import styles from './combinedquestionary.module.css';
import CustomRichTextEditor from '@/app/components/richTextEditor/editor';
import { Section } from '@/app/types/questionary';
import { EnlargeIcon } from '@/app/svg_icons/icons';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import { useTheme } from '@mui/material/styles';

export default function MultipleChoice({
  control,
  errors,
  restoreQuestionCheckpoint,
  saveQuestionCheckpoint,
  qIndex,
  deleteQuestion,
  watch,
  update,
}: {
  control: Control<Section>;
  errors: FieldErrors<Section>;
  restoreQuestionCheckpoint: any;
  saveQuestionCheckpoint: any;
  qIndex: number;
  deleteQuestion: any;
  watch: UseFormWatch<Section>;
  update: UseFieldArrayUpdate<Section>;
}) {
  const theme = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSavePopup = () => {
    setIsModalOpen(false);
  };

  const onCancelPopup = () => {
    restoreQuestionCheckpoint(qIndex);
    setIsModalOpen(false);
  };

  const onOpenPopup = () => {
    setIsModalOpen(true);
    saveQuestionCheckpoint(qIndex);
  };

  const handleAnswerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedIndex = parseInt(event.target.value);
    const currentQuestion = watch(`questions.${qIndex}`);
    const selectedOptionText = currentQuestion.options?.[selectedIndex] || '';
    update(qIndex, { ...currentQuestion, correctAnswer: selectedOptionText });
  };

  return (
    <div className={styles.multiContainer}>
      {/* Header */}
      <div className={styles.multiHeader}>
        <Button
          onClick={() => deleteQuestion(qIndex)}
          className="connect-btn-sm"
          size="small"
          variant="outlined"
          color="error"
        >
          Remove
        </Button>
        <IconButton onClick={onOpenPopup} className="connect-btn-sm w-[24px] h-[24px]" sx={{border:"1px solid",borderColor:"#4f52bd80",borderRadius:"4px"}} color="primary">
          <EnlargeIcon width="24px" height="24px" fillColor={theme.palette.primary.main} />
        </IconButton>
      </div>

      {/* Question Body */}
      <div className={styles.multiBody}>
        <div className={styles.multiLeftPanel}>
          {/* Question */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Question {qIndex + 1}</CustomInputLabel>
            <Controller
              name={`questions.${qIndex}.question`}
              control={control}
              render={({ field }) => (
                <CustomRichTextEditor
                  placeholder="Enter your question here..."
                  value={field.value}
                  enableMenuBar={true}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          {/* Explanation */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Explanation</CustomInputLabel>
            <Controller
              name={`questions.${qIndex}.explanation`}
              control={control}
              render={({ field }) => (
                <CustomRichTextEditor
                  placeholder="Explain why this is the correct answer..."
                  value={field.value || ''}
                  enableMenuBar={true}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
        </div>

        {/* Divider */}
        <div className={styles.multiDivider} />

        {/* Options */}
        <div className={styles.multiOptionsPanel}>
          <RadioGroup name="answer-options" onChange={handleAnswerChange}>
            {['A', 'B', 'C', 'D'].map((label, index) => (
              <div key={label} className={styles.multiOptionRow}>
                <FormControlLabel style={{marginRight:"0px"}} value={index} control={<Checkbox size="small" />} label={`${label}.`} />
                <Controller
                  name={`questions.${qIndex}.options.${index}`}
                  control={control}
                  render={({ field }) => (
                    <InputBase
                      {...field}
                      fullWidth
                      className={styles.multiFlex1}
                      placeholder={`Write option ${index + 1}...`}
                      error={!!errors.questions?.[qIndex]}
                    />
                  )}
                />
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>

      {/* Modal View */}
      <Dialog onClose={onCancelPopup} fullWidth maxWidth="md" open={isModalOpen}>
      <DialogTitle>Multiple Choice Question</DialogTitle>
      <div className="p-10 pt-0 max-h-[80%] overflow-auto" style={{display:"flex",flexDirection:"column",gap:"10px"}}>
          {/* Question (Modal) */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Question {qIndex + 1}</CustomInputLabel>
            <Controller
              name={`questions.${qIndex}.question`}
              control={control}
              render={({ field }) => (
                <CustomRichTextEditor
                  placeholder="Enter your question here..."
                  value={field.value}
                  enableMenuBar={true}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          {/* Explanation (Modal) */}
          <div className={formStyles.inputField}>
            <CustomInputLabel>Explanation</CustomInputLabel>
            <Controller
              name={`questions.${qIndex}.explanation`}
              control={control}
              render={({ field }) => (
                <CustomRichTextEditor
                  placeholder="Explain why this is the correct answer..."
                  value={field.value || ''}
                  enableMenuBar={true}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          {/* Options in Modal */}
          {['A', 'B', 'C', 'D'].map((label, index) => (
            <div key={label} className={formStyles.inputField}>
              <FormControlLabel control={<Checkbox size="small" />} label={`${label}.`} />
              <Controller
                name={`questions.${qIndex}.options.${index}`}
                control={control}
                render={({ field }) => (
                  <CustomRichTextEditor
                    placeholder={`Write option ${index + 1}`}
                    value={field.value || ''}
                    enableMenuBar={true}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>
          ))}
        </div>
      <DialogActions style={{padding:"12px 3.5rem"}}>
        <Button onClick={onCancelPopup} variant="outlined" color="primary">Cancel</Button>
        <Button onClick={onSavePopup} variant="contained" color="primary">Save</Button>
      </DialogActions>
      {/* <CustomModal open={false} width="60%" height="80%" onSave={onSavePopup} onClose={onCancelPopup}>

      </CustomModal> */}
      </Dialog>
    </div>
  );
}