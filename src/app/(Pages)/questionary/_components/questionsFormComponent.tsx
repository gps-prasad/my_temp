'use client'
import { Button, Stack, Typography, useTheme } from '@mui/material'
import React, { useEffect, useState } from 'react'
import MultipleChoice from './multipleChoice'
import SectionSettingsForm from './sectionSettingsForm'
import { Form, Resolver, useFieldArray, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomModal from '@/app/components/customModal'
import { Section, sectionSchema } from '@/app/types/questionary'

const emptyQuestion = {
      question: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      explanation: '',
    }


export default function QuestionsFormComponent({activeSectionIndex,setSections,sections}:{activeSectionIndex:any,setSections:any,sections:any}) {
    const theme = useTheme();
    const [pendingDeletionCount, setPendingDeletionCount] = useState(0);
    const [questionCheckpoint,setQuestionCheckpoint] = useState<any>()
    const { control, handleSubmit, reset,trigger, getValues, watch, formState:{errors, isDirty } } = useForm<Section>({
      defaultValues: sections[activeSectionIndex],
      resolver: yupResolver(sectionSchema) as Resolver<Section>,
    });
    const { fields: questionFields, append, remove, update } = useFieldArray({
      control,
      name: 'questions'
    });
    const [isModalOpen,setIsModalOpen] = useState(false);

  useEffect(()=>{
      reset(sections[activeSectionIndex])
  },[activeSectionIndex])


  useEffect(()=>{
    sections[activeSectionIndex].status = isDirty?'Editing':'Saved'
    setSections([...sections])
  },[isDirty])

  const settingsSectionSubmitted = async (e:any) => {
    const isValid = await trigger(['type','numberOfQuestions','marksPerQuestion']);
    if (!isValid) return
    if (e.target.name === 'type') {
      if (e.target.value !== sections[activeSectionIndex].type && questionFields.length > 0) {
        const countToDelete = questionFields.length;
        setPendingDeletionCount(countToDelete);      
        setIsModalOpen(true)
      }
      else if (sections[activeSectionIndex].type === "" && questionFields.length === 0) {
        const newFields = Array.from({ length: getValues('numberOfQuestions') }, () => ({
          question: '',
          options: ['', '', '', ''],
          correctAnswer: '',
          explanation: '',
        }));
        append(newFields);
      }
    }
    else if (e.target.name === 'numberOfQuestions') {
      console.log('numberOfQuestions')
      if ( e.target.value - questionFields.length >= 0 ) {
        const newFields = Array.from({ length: e.target.value - questionFields.length }, () => ({
          question: '',
          options: ['', '', '', ''],
          correctAnswer: '',
          explanation: '',
        }));
        append(newFields);
      }
      else if ( e.target.value - questionFields.length < 0 ) {
        const countToDelete = questionFields.length - e.target.value;
        setPendingDeletionCount(countToDelete);      
        setIsModalOpen(true)
      }
    }
    else if (e.target.name === 'marksPerQuestion') {
      sections[activeSectionIndex].marksPerQuestion = e.target.value
      setSections([...sections])
    }
  }

  const deleteQuestion = (qIndex:number) => {
    if (sections[activeSectionIndex].questions && sections[activeSectionIndex].questions.length > qIndex) {
      console.log(watch('questions'))
      remove(qIndex);
      const currentQuestions = watch('questions');
      console.log(currentQuestions)
      reset({...getValues(),questions:currentQuestions})
      sections[activeSectionIndex].status = 'Editing'
      setSections([...sections])
      }
  }

  const handleContinueDeletion = () => {
    if (sections[activeSectionIndex].questions) {
    const currentLength = questionFields.length;
    const indexesToRemove = [...Array(pendingDeletionCount).keys()].map(i => currentLength - 1 - i);
    remove(indexesToRemove);
    setIsModalOpen(false)
    }
  };

  const saveQuestionCheckpoint = (qIndex: number) => {
    const currentQuestion = watch(`questions.${qIndex}`);
    console.log(currentQuestion)
    setQuestionCheckpoint({...currentQuestion});
    console.log(`Saved checkpoint for task ${qIndex}:`, currentQuestion);
  };

  const restoreQuestionCheckpoint = (qIndex: number) => {
    if (questionCheckpoint) {
      update(qIndex, questionCheckpoint);
      console.log(`Restored checkpoint for task ${qIndex}:`, questionCheckpoint);
    }
  };

  const onSubmit = (data:any) => {
    setSections((prevSections:any) => 
      prevSections.map((section:any, index:number) =>
        index === activeSectionIndex ? {...sections[activeSectionIndex],...data} : section
      ))
    reset({...sections[activeSectionIndex],...data})
    window.alert(JSON.stringify({...sections[activeSectionIndex],...data}))
  };
  return (
    <form onSubmit={handleSubmit(onSubmit,(errors)=>console.log(errors))} className='flex flex-col min-h-[100%] max-h-[100%] w-[100%] overflow-y-auto'>
        <div className='flex-1 p-2 pr-[24px] pl-[16px] scrollbar-hide overflow-y-scroll space-y-3' style={{backgroundColor:'#fafafa'}}>
            <SectionSettingsForm settingsSectionSubmitted={settingsSectionSubmitted} control={control} errors={errors}/>
            {questionFields.map((question:any,index:number)=>{
              return (
                <MultipleChoice control={control} errors={errors} restoreQuestionCheckpoint={restoreQuestionCheckpoint} saveQuestionCheckpoint={saveQuestionCheckpoint} deleteQuestion={deleteQuestion} watch={watch} update={update} key={index} qIndex={index}/>
              )
            })}
        </div>
      <Stack direction={"row"} className='border-t' spacing={2} padding={1} sx={{justifyContent:'end',alignItems: "center",borderColor:theme.palette.borderColor,paddingRight:3}}>
        <Button type='submit' disabled={sections[activeSectionIndex].status!=="Editing"} variant='contained' size='small'>Save</Button>
      </Stack>
      <CustomModal open={isModalOpen} width={'30%'} onSave={handleContinueDeletion} onClose={()=>setIsModalOpen(false)}>
            <Typography>Selecting the number of questions less than the existing existing Questions will delete some question. Still do you want to delete?</Typography>
      </CustomModal>
    </form>
  )
}
