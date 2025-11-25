'use client'
import { useReactToPrint, UseReactToPrintFn } from 'react-to-print';
import React, { Ref, useEffect, useRef, useState } from "react";
import { Button, Stack, useTheme } from '@mui/material';
import {SettingsIcon} from '@/app/svg_icons/icons'
import { BoxedHeader, MinimalistLineHeader, SimpleCenteredHeader, StylishBoldItalicHeader, TwoColumnHeader } from './headerTemplates';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import CustomBreadcrumbs from '@/app/components/breadcrumbs';

const testData = {
  schoolName: "Epistemo Vikas Leadership School",
  testInfo: {
    testNo: 3,
    academicYear: "2024–25",
    subject: "Social Science",
    date: "06/12/24",
    grade: 9,
    section: "A",
    marks: 40,
    duration: "1h 30m",
  },
  generalInstructions: [
    "Please check that this question paper contains 5 printed pages.",
    "Please check that this question paper contains VI sections.",
    "Answer all questions.",
  ],
  sections: [
    {
      label: "A",
      instructions: "Section A - Question no. 1 to 8 are MCQs of 1 mark each.",
      questions: [
        {
          number: 1,
          alignment: "horizontal",
          question: `<p>Who led the Salt March during India’s independence movement?</p>`,
          options: [
            "Subhas Chandra Bose",
            "Bhagat Singh",
            "Mahatma Gandhi",
            "Jawaharlal Nehru",
          ],
        },
        {
          number: 2,
          alignment: "vertical",
          question: "Which ancient civilization developed along the Indus River?",
          options: [
            "Mesopotamian",
            "Egyptian",
            "Indus Valley",
            "Chinese",
          ],
        },
      ],
    },
  ],
};


type TableData = {
  headers: string[];
  rows: string[][];
};

type Question = {
  number: number;
  alignment:string;
  question: string;
  options?: string[];
  table?: TableData;
};

type Section = {
  label: string;
  instructions: string;
  questions: Question[];
};

type TestInfo = {
  testNo: number;
  academicYear: string;
  subject: string;
  date: string;
  grade: number | string;
  section: string;
  marks: number;
  duration: string;
};

type QuestionPaperProps = {
  data: {
    schoolName: string;
    testInfo: TestInfo;
    generalInstructions: string[];
    sections: Section[];
  },
  printRef: Ref<HTMLDivElement> | null,
};

const alignmentOptions = ['vertical', 'horizontal', 'grid'] as const;
type Alignment = typeof alignmentOptions[number];

const Template1: React.FC<QuestionPaperProps> = ({
  data,printRef
}) => {
  const {sections,generalInstructions } = data
  const theme = useTheme();
  function handleChangeAlignment(questionNumber:number, newAlignment:Alignment) {
    sections.forEach(section => {
      section.questions.forEach(q => {
        if (q.number === questionNumber) {
          q.alignment = newAlignment;
        }
      });
    });
    renderSections();
    console.log('re render')
  }

  useEffect(()=>{
    renderSections()
  },[])

  const renderSections = () => {
    const sectionsDiv = document.getElementById("sections");
    if (!sectionsDiv) return;
  
    sectionsDiv.innerHTML = '';
  
    sections.forEach((section:Section) => {
      const sectionWrapper = document.createElement('div');
      sectionWrapper.className = 'mt-6';
  
      const sectionTitle = document.createElement('div');
      sectionTitle.className = 'font-semibold text-center underline mb-2';
      sectionTitle.textContent = `SECTION – ${section.label}`;
      sectionWrapper.appendChild(sectionTitle);
      const sectionInstructions = document.createElement('div');
      sectionInstructions.className = 'font-semibold text-base mb-2';
      sectionInstructions.textContent = `${section.instructions}`;
      sectionWrapper.appendChild(sectionInstructions);
  
      section.questions.forEach((q:Question) => {
        const alignment = q.alignment || 'horizontal';
  
        const questionDiv = document.createElement('div');
        questionDiv.className = 'mb-4';
  
        const questionTextDiv = document.createElement('div');
        questionTextDiv.className = 'mb-1 flex space-x-1';
        questionTextDiv.innerHTML = `<strong>${q.number}.</strong> <span class="flex-1">${q.question}</span>`;
        questionDiv.appendChild(questionTextDiv);
  
        const ul = document.createElement('ul');
        ul.className = `list-none pl-4 gap-2 ${
          alignment === 'vertical' ? 'flex flex-col' :
          alignment === 'horizontal' ? 'flex flex-row flex-wrap justify-between' :
          alignment === 'grid' ? 'grid grid-cols-2 gap-2' : ''
        }`;
  
        q.options?.forEach((opt:string, optIdx:number) => {
          const li = document.createElement('li');
          li.className = 'flex items-start';
          const label = document.createElement('label');
          label.textContent = `${String.fromCharCode(97 + optIdx)}. ${opt}`;
          li.appendChild(label);
          ul.appendChild(li);
        });
  
        questionDiv.appendChild(ul);
  
        const configDiv = document.createElement('div');
        configDiv.className = 'relative print:hidden';
  
        const gearBtn = document.createElement('button');
        gearBtn.innerHTML = SettingsIcon({fillColor:theme.palette.primary.light})
        gearBtn.className = 'text-sm rounded border bg-gray-100';
        gearBtn.style.padding = '4px'
        configDiv.appendChild(gearBtn);
        
        // Dropdown container (initially hidden)
        const dropdown = document.createElement('div');
        dropdown.style.display = 'none';
        dropdown.className = 'absolute mt-2 p-2 border rounded bg-white shadow z-10';
        dropdown.setAttribute('data-question', q.number.toString());
        configDiv.appendChild(dropdown);
        
        // Populate options
        alignmentOptions.forEach(opt => {
          const item = document.createElement('div');
          item.textContent = opt;
          item.className = `cursor-pointer px-3 py-1 rounded text-sm mb-1 ${
            alignment === opt ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-800'
          }`;
          item.onclick = () => {
            handleChangeAlignment(q.number, opt);
        
            // Update styles
            Array.from(dropdown.children).forEach(child => {
              child.className = 'cursor-pointer px-3 py-1 rounded text-sm mb-1 bg-gray-100 text-gray-800';
            });
            item.className = 'cursor-pointer px-3 py-1 rounded text-sm mb-1 bg-blue-500 text-white';
            dropdown.style.display = 'none'; // optionally hide after selection
          };
          dropdown.appendChild(item);
        });
        
        // Toggle dropdown visibility
        gearBtn.onclick = () => {
          dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        };
        
        questionTextDiv.appendChild(configDiv);
        sectionWrapper.appendChild(questionDiv);
      });
  
      sectionsDiv.appendChild(sectionWrapper);
    });
  };
  
  return (
    <>
    <div ref={printRef} className="p-6 max-w-4xl mx-auto bg-white text-black font-serif border border-gray-300 shadow">
    {/* Header */}
    <Stack direction={'column'} spacing={2} marginBottom={2}>
      <SimpleCenteredHeader/>
      {/* <TwoColumnHeader/>
      <BoxedHeader/>
      <MinimalistLineHeader/>
      <StylishBoldItalicHeader/> */}
    </Stack>
    {/* General Instructions */}
    <div className="mb-4">
      <h2 className="font-semibold underline">General Instructions:</h2>
      <ul className="list-disc list-inside text-sm space-y-1 mt-1 ml-4">
        {generalInstructions.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>

    {/* Sections */}
    <div id="sections">

    </div>
  </div>
    </>
  );
};


export default function QuestionaryPaperPreview() {
  const componentRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });
  return (
    <div className="h-[100%] flex flex-col overflow-auto scrollbar-hide">
      <CustomBreadcrumbs classNames="shadow sticky" />
      <Content handlePrint={handlePrint}/>
      <div className="flex m-0 overflow-y-auto scrollbar-hide">
        <div className="flex-1 flex flex-col overflow-auto scrollbar-hide p-2">
          <Template1 data={testData} printRef={componentRef}/>
        </div>
      </div>
    </div>
  )
}

const Content = ({handlePrint}:{handlePrint:UseReactToPrintFn}) => {
    const theme = useTheme()
    return (
        <div className="p-[12px] max-h-[100px] rounded-none border-b border-0 flex justify-between items-center shadow-none" style={{borderColor:theme.palette.borderColor}}>
            <div className="w-full flex justify-between">
              <h2 className="font-semibold block text-[1.25rem]">Prefinal Exam paper</h2>
              <div className="flex gap-2 ml-auto items-center">
                <Button  onClick={()=>handlePrint()} variant="outlined" size='small' className="text-cyan-600">Print</Button>
                <Button variant="contained" size='small' className="text-cyan-600">Save</Button>
              </div>
            </div>
      </div>
    )
  }
