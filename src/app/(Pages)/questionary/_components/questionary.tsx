'use client'
import React, { useState } from 'react'
import ExamDetails from './examDetails';
import * as Yup from 'yup';
import CustomBreadcrumbs from '@/app/components/breadcrumbs';
import CustomTabsComponent from '@/app/components/customTabsComponent';
import QuestionaryDetails from './questionaryDetails';
import QuestionarySections from './questionarySections';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Section, TestInfoFormValues } from '@/app/types/questionary';
import styles from './combinedquestionary.module.css';

const questionaryPageData = {
  "testInfo": {
    "title": "Pre-final year end exam Examination",
    "class": "8th",
    "section": "B",
    "subject": "Biology",
    "chapter": "Photosynthesis",
    "totalMarks": 60,
    "allocatedTime": "40 min",
    "testType": "weekly test"
  },
  "sections": [
    {
      "sectionId": 1,
      "sectionName": "Section - I",
      "type": "MCQ",
      "marksPerQuestion": 10,
      "numberOfQuestions": 2,
      "totalMarks": 20,
      "status": "Saved",
      "questions": [
        {
          "questionId": 101,
          "question": "Who led the Salt March during India’s independence movement?",
          "options": [
            "Subhas Chandra Bose",
            "Bhagat Singh",
            "Mahatma Gandhi",
            "Jawaharlal Nehru"
          ],
          "correctAnswer": "Mahatma Gandhi",
          "explanation": "The Salt March in 1930 was led by Mahatma Gandhi to protest against the British salt tax."
        },
        {
          "questionId": 102,
          "question": "Which ancient civilization developed along the Indus River?",
          "options": [
            "Mesopotamian",
            "Egyptian",
            "Indus Valley",
            "Chinese"
          ],
          "correctAnswer": "Indus Valley",
          "explanation": "The Indus Valley Civilization was one of the world's oldest, flourishing around 2500 BCE in present-day Pakistan and northwest India."
        }
      ]
    },
    {
      "sectionId": 2,
      "sectionName": "Section - II",
      "type": "MCQ",
      "marksPerQuestion": 15,
      "numberOfQuestions": 1,
      "totalMarks": 15,
      "status": "Saved",
      "questions": [
        {
          "questionId": 201,
          "question": "Which is the largest desert in the world?",
          "options": [
            "Sahara",
            "Gobi",
            "Arctic",
            "Kalahari"
          ],
          "correctAnswer": "Sahara",
          "explanation": "The Sahara Desert in Africa is the largest hot desert in the world."
        }
      ]
    }
  ]
}

const validationSchema = Yup.object({
  Name: Yup.string().required('Name is required'),
  class: Yup.string().required('Class is required'),
  section: Yup.string().required('Section is required'),
  subject: Yup.string().required('Subject is required'),
  chapter: Yup.string().required('Chapter is required'),
  totalMarks: Yup.number()
    .required('Total marks are required')
    .positive('Marks must be a positive number'),
  allocatedTime: Yup.string().required('Allocated time is required'),
  testType: Yup.string().required('Test type is required'),
  generalInstructions: Yup.string().required('General instructions are required')
});

function Questionary() {
  const [sections, setSections] = useState<Section[]>(questionaryPageData.sections);
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);
  const methods = useForm<TestInfoFormValues>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      Name: '',
      class: '',
      section: '',
      subject: '',
      chapter: '',
      totalMarks: 0,
      allocatedTime: '',
      testType: '',
      generalInstructions: '',
    },
  });
  const customTabs = [
    {
      name: "details",
      label: "Details",
      component: <QuestionaryDetails formMethods={methods} />,
    },
    {
      name: "sections",
      label: "Sections",
      component: <QuestionarySections activeSectionIndex={activeSectionIndex} setActiveSectionIndex={setActiveSectionIndex} sections={sections} setSections={setSections} />,
    },
  ];
  return (
    <div className={styles.quesContainer}>
      <FormProvider {...methods}>
        <CustomBreadcrumbs classNames={styles.quesStickyBreadcrumbs} />
        <ExamDetails />
        <div className={styles.quesTabsWrapper}>
          <CustomTabsComponent customTabs={customTabs} />
        </div>
      </FormProvider>
    </div>
  )
}

export default Questionary