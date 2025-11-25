'use client'
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import AsyncAutocomplete from '@/app/components/ui/typeHead';
import { Button } from '@mui/material';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import ModalPopupFooter from '../_components/modalPopupFooter';
import useHttpClient from '@/app/hooks/httpClient';

export default function IframePage() {
  const [isIframe, setIsIframe] = useState(false);
  const {post} = useHttpClient()
  const methods = useForm({});

  const onSubmit = (data: any) => {
    console.log(data)
    post(data)
  }


  useEffect(() => {
    const inIframe = window.self !== window.top;
    setIsIframe(inIframe);

    if (!inIframe) {
      setIsIframe(false);
    }
  }, []);

  if (!isIframe) return <p>not an iframe</p>;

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

  return (
    <div className='flex flex-col h-[100%]'>
    <FormProvider {...methods}>
      <form className='flex-1' onSubmit={methods.handleSubmit(onSubmit)}>  
      <div> 
        <CustomInputLabel>Course</CustomInputLabel>
        <AsyncAutocomplete
          name="course"
          label="Course"
          fetchOptions={fetchSubjectsAndYears}
        />
      </div>
      </form>
      <ModalPopupFooter>
        <Button size='small' type="submit" variant="contained">Submit</Button>
      </ModalPopupFooter>
    </FormProvider>
    </div>
  );
}
