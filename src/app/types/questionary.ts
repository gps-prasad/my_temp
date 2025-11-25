import * as yup from 'yup';

export type Question = {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  };

  
export type Props = {
    sectionData: Section;
    onSave: (data: Section) => void;
    sectionIndex: number;
  };

export type TestInfoFormValues = {
    Name: string;
    class: string;
    section: string;
    subject: string;
    chapter: string;
    totalMarks: number;
    allocatedTime: string;
    testType: string;
    generalInstructions: string;
  };

export const sectionSchema = yup.object().shape({
  sectionName: yup.string(),
  type: yup.string().required('Type is required'),
  marksPerQuestion: yup
    .number()
    .positive('Marks must be positive')
    .required('Marks per question is required'),
  numberOfQuestions: yup
    .number()
    .positive('Marks must be positive')
    .required('Number of questions is required'),
  status: yup.string(),
  instructions: yup.string().optional(),
  questions: yup
    .array()
    .of(
      yup.object().shape({
        question: yup.string().required('Question text is required'),
        options: yup
          .array()
          .of(yup.string().required('Option cannot be empty'))
          .length(4, 'There must be exactly 4 options').required("Options cannot be empty"),
        correctAnswer: yup
          .string()
          .required('Correct answer is required')
          .test('match-option', 'Correct answer must be one of the options', function (value) {
            const options = this.parent.options || [];
            return options.includes(value);
          }),
        explanation: yup.string().optional()
      })
    )
});
  
export type Section = yup.InferType<typeof sectionSchema>;