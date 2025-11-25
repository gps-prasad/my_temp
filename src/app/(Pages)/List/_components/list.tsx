"use client"
import CustomTreeViewComponent from '@/app/components/customTreeViewComponent';
import React, { useState, useEffect } from 'react';
import CustomBreadcrumbs from '../../../components/breadcrumbs';
import { useTheme } from '@mui/material/styles';
import TablesSuperComponent from '../../../components/listTables/tablesSuperComponent';
import useHttpClient from '@/app/hooks/httpClient';
import SidePanelToggleButton from '@/app/components/sidePanelToggleButton';
import Styles from './listPage.module.css'; 


const SCHOOL_MODULES = [
  {
    id: "subjects",
    name: "Subjects",
    type: "Group",
    children: [
      { id: "All_subjects", name: "All", type: "Module", value: "subjects" },
      { id: "My_subjects", name: "My subjects", type: "Module", value: "subjects" },
      { id: "My_chapters", name: "My chapters", type: "Module", value: "subjects" },
    ],
  },
  {
    id: "classes",
    name: "Class room",
    type: "Group",
    children: [
      { id: "All_classes", name: "All", type: "Module", value: "sections" },
      { id: "My_classes", name: "My classes", type: "Module", value: "sections" },
      { id: "All_sections", name: "All sections", type: "Module", value: "sections" },
    ],
  },
  {
    id: "Calendar",
    name: "Calendar",
    type: "Group",
    children: [
      { id: "Holidays", name: "Holidays", type: "Module", value: "calendar" },
      { id: "My_leaves", name: "My leaves", type: "Module", value: "leaves" },
      { id: "Events", name: "Events", type: "Module", value: "events" },
    ],
  },
  {
    id: "LearningPlans",
    name: "Learning plans",
    type: "Group",
    children: [
      { id: "All_plans", name: "All plans", type: "Module", value: "learningPlans" },
    ],
  },
  {
    id: "attendance",
    name: "Attendance",
    type: "Group",
    children: [
      { id: "All_attendance", name: "All", type: "Module", value: "attendance" },
      { id: "My_section_attendance", name: "My sections", type: "Module", value: "attendance" },
    ],
  },
  {
    id: "communication",
    name: "Communication",
    type: "Group",
    children: [
      { id: "All_announcements", name: "All announcements", type: "Module", value: "announcements" },
      { id: "Parent_interactions", name: "Parent interactions", type: "Module", value: "announcements" },
      { id: "News_letters", name: "News letters", type: "Module", value: "announcements" }
    ],
  },
  {
    id: "questions",
    name: "Questions",
    type: "Group",
    children: [
      { id: "All_questions", name: "All", type: "Module", value: "questions" },
      { id: "In_progress_questions", name: "In progress", type: "Module", value: "questions" },
      { id: "Published_questions", name: "Published", type: "Module", value: "questions" },
      { id: "AI_drafted_questions", name: "AI drafted", type: "Module", value: "questions" },
      { id: "Important_questions", name: "Important questions", type: "Module", value: "questions" },
    ],
  },
  {
    id: "questionPapers",
    name: "Question papers",
    type: "Group",
    children: [
      { id: "All_questionPapers", name: "All", type: "Module", value: "questionPapers" },
      { id: "In_progress_questionPapers", name: "In progress", type: "Module", value: "questionPapers" },
      { id: "Published_questionPapers", name: "Published", type: "Module", value: "questionPapers" },
      { id: "Class_tests_questionPapers", name: "Class tests", type: "Module", value: "questionPapers" },
      { id: "Mid_term_questionPapers", name: "Mid term", type: "Module", value: "questionPapers" },
      { id: "Annual_questionPapers", name: "Annual", type: "Module", value: "questionPapers" },
    ],
  },
  {
    id: "exams",
    name: "Exams",
    type: "Group",
    children: [
      { id: "All_exams", name: "All", type: "Module", value: "exams" },
      { id: "Upcoming_exams", name: "Upcoming exams", type: "Module", value: "exams" },
    ],
  },
  // {
  //   id: "students",
  //   name: "Students Management",
  //   type: "Group",
  //   children: [
  //     { id: "All_students", name: "Student Enrollment", type: "Module", value: "students" },
  //     { id: "My_section_students", name: "Attendance Tracking", type: "Module", value: "students" },
  //     { id: "student-performance", name: "Performance Reports", type: "Module", value: "students" },
  //   ],
  // },
  // {
  //   id: "teachers",
  //   name: "Teachers Management",
  //   type: "Group",
  //   children: [
  //     { id: "teacher-schedule", name: "Class Schedules", type: "Module", value: "teachers" },
  //     { id: "teacher-attendance", name: "Attendance Management", type: "Module", value: "teachers" },
  //     { id: "teacher-performance", name: "Performance Evaluation", type: "Module", value: "teachers" },
  //   ],
  // },
  // {
  //   id: "customRecords",
  //   name: "Custom Records",
  //   type: "Group",
  //   children: [
  //     { id: "custom-record", name: "Custom Records", type: "Module", value: "customRecord" },
  //   ],
  // },
  // {
  //   id: "uiActions",
  //   name: "UI Actions",
  //   type: "Group",
  //   children: [
  //     { id: "ui-action", name: "UI Action", type: "Module", value: "uiAction" },
  //   ],
  // },
  // {
  //   id: "tables",
  //   name: "Tables",
  //   type: "Group",
  //   children: [
  //     { id: "sys_tables", name: "System Tables", type: "Module", value: "sys_tables" },
  //     { id: "custom_tables", name: "Custom Tables", type: "Module", value: "custom_tables" },
  //   ],
  // },
];


const studentsConfig = {
    "tableName": "Students",
    "tableId": "students_table",
    "description": "Student management table",
    "lastUpdated": "2025-03-25T12:34:56Z",
    "permissions": "admin",
    "columns": [
        {
          "field": "name",
          "headerName": "Name",
          "width": 180,
          "editable": false
        },
        {
          "field": "age",
          "headerName": "Age",
          "type": "number",
          "width": 80,
          "align": "left",
          "headerAlign": "left",
          "editable": false
        },
        {
          "field": "enrollmentDate",
          "headerName": "Enrollment Date",
          "type": "date",
          "width": 180,
          "editable": false
        },
        {
          "field": "department",
          "headerName": "Department",
          "width": 220,
          "editable": false,
          "type": "singleSelect",
          "valueOptions": ["Science", "Arts", "Engineering", "Business"]
        }
      ]          
  }

const studentsData = [
{
    "id" : 1,
    "name": "John Doe",
    "age": 22,
    "enrollmentDate": "2022-09-15",
    "department": "Science"
},
{
    "id" : 2,
    "name": "Jane Smith",
    "age": 21,
    "enrollmentDate": "2023-01-10",
    "department": "Engineering"
},
{
    "id" : 3,
    "name": "Alice Johnson",
    "age": 23,
    "enrollmentDate": "2021-08-25",
    "department": "Business"
},
{
    "id" : 4,
    "name": "Bob Brown",
    "age": 24,
    "enrollmentDate": "2020-05-17",
    "department": "Arts"
},
{
    "id" : 5,
    "name": "Charlie Davis",
    "age": 22,
    "enrollmentDate": "2022-11-12",
    "department": "Science"
},
{
    "id" : 6,
    "name": "Eve Martinez",
    "age": 20,
    "enrollmentDate": "2024-02-08",
    "department": "Engineering"
},
{
    "id" : 7,
    "name": "David Wilson",
    "age": 25,
    "enrollmentDate": "2019-03-22",
    "department": "Business"
},
{
    "id" : 8,
    "name": "Grace Lee",
    "age": 23,
    "enrollmentDate": "2021-07-14",
    "department": "Arts"
}
]


export default function ListPage() {
  const theme = useTheme();
  const { get } = useHttpClient();
  const [treeViewPanelWidth, setTreeViewPanelWidth] = useState(300);
  const [isTreeViewOpen, setIsTreeViewOpen] = useState(true);
  const [activeContent, setActiveContent] = useState(``)

  useEffect(() => {
    document.documentElement.style.setProperty('--list-page-divider-color', theme.palette.divider);
    document.documentElement.style.setProperty('--list-page-text-primary-color', theme.palette.text.primary);
    document.documentElement.style.setProperty('--list-page-treeview-panel-width', `${treeViewPanelWidth-50}px`);
    document.documentElement.style.setProperty('--list-page-toggle-button-left', isTreeViewOpen ? `${treeViewPanelWidth-50}px` : '0px');
  }, [theme, treeViewPanelWidth, isTreeViewOpen]);

  return (
    <div className={Styles.listPageContainer}>
      <CustomBreadcrumbs classNames={Styles.listPageBreadcrumbs} />
      <div className={Styles.listPageMainContent}>
        <div className={`${Styles.listPageTreeViewPanel} ${!isTreeViewOpen && Styles.listPageTreeViewPanelHidden}`}>
          <CustomTreeViewComponent displayIcons={false} data={SCHOOL_MODULES} active="transport-routes" setActiveContent={setActiveContent} />
        </div>
        <div className={Styles.listPageContentArea}>
          <TablesSuperComponent name={activeContent} />
        </div>
        <SidePanelToggleButton
          isOpen={isTreeViewOpen}
          handleClick={() => setIsTreeViewOpen(!isTreeViewOpen)}
          onResize={(w) => setTreeViewPanelWidth(w)}
          minWidth={300}
          maxWidth={600}
          toggleButtonStyles={{
            left: `var(--list-page-toggle-button-left)`,
            top: '50%',
            transform: 'translateX(-50%)'
          }}
          indicatorBarStyles={{ left: '0px' }}
        />
      </div>
    </div>
  )
}
