"use client"
import CustomTreeViewComponent from "./customTreeViewComponent";
import { useTheme } from "@mui/material";
import React, { useEffect, useState } from 'react'
import CustomBreadcrumbs from "../../../../components/breadcrumbs";
import FormsSuperComponent from "../../../../components/details/formsSuperComponent";
import TablesSuperComponent from "../../../../components/listTables/tablesSuperComponent";
import CustomTabsComponent from "../../../../components/customTabsComponent";
import TimeTableDesigner from "../../../../components/timeTable/timeTableDesigner";
import TimeTableDayConfigForm from "../../../../components/details/timeTableDay";
import TimeTableHolidayForm from "../../../../components/details/timeTableHoliday";
import TimeTablePeriodForm from "../../../../components/details/timeTablePeriod";
import TableDesigner from "../../../../components/tableDesigner/_components/tableDesigner";
import DynamicTable from "../../../../components/dynamicTable";
import EmailForm from "../../../../components/mail";
import { useRecordContext } from "../_context";
import { useParams, useSearchParams } from 'next/navigation';
import SidePanelToggleButton from "@/app/components/sidePanelToggleButton";
import TimeTableDesignerProvider from "@/app/lib/contextProviders/timeTableDesigner";
import AppRightSidebar from "./appRightSidebar";
import styles from "./record.module.css";
import { Content } from "./content";
import ClientScriptsTable from "@/app/components/listTables/clientScriptsTable";

const teachersConfig = {
    "tableName": "Teachers",
    "tableId": "teachers_table",
    "description": "Teacher management table",
    "lastUpdated": "25-03-2025",
    "permissions": "viewer",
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
          "field": "hireDate",
          "headerName": "Hire Date",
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
          "valueOptions": ["Mathematics", "Science", "Literature", "History", "Physical Education"]
        }
      ]
      
}

const teachersData = [
{
    "id" : 1,
    "name": "Michael Clark",
    "age": 35,
    "hireDate": "2018-06-12",
    "department": "Mathematics"
},
{
    "id" : 2,
    "name": "Sarah Adams",
    "age": 29,
    "hireDate": "2020-03-25",
    "department": "Science"
},
{
    "id" : 3,
    "name": "James Evans",
    "age": 42,
    "hireDate": "2015-09-03",
    "department": "Literature"
},
{
    "id" : 4,
    "name": "Emma Johnson",
    "age": 39,
    "hireDate": "2017-11-14",
    "department": "History"
},
{
    "id" : 5,
    "name": "David Moore",
    "age": 28,
    "hireDate": "2022-02-17",
    "department": "Physical Education"
},
{
    "id" : 6,
    "name": "Olivia Harris",
    "age": 33,
    "hireDate": "2019-08-09",
    "department": "Science"
},
{
    "id" : 7,
    "name": "Liam Roberts",
    "age": 31,
    "hireDate": "2021-05-30",
    "department": "Mathematics"
},
{
    "id" : 8,
    "name": "Sophia Walker",
    "age": 45,
    "hireDate": "2014-12-02",
    "department": "Literature"
}
]

const studentsFormConfig = {
  "title": "Student Registration Form",
  "description": "Please fill out the information to register as a student.",
  "columns": 2,
  "fields": [
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'text-area',
      display_type_label: 'Full Name',
      id: 'firstName',
      existing: false,
      label: 'Full Name',
      mandatory: true,
      max_length: 50,
      name: 'firstName',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'string',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'email',
      display_type_label: 'Email Address',
      id: 'email',
      existing: false,
      label: 'Email Address',
      mandatory: true,
      max_length: 255,
      name: 'email',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'email',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'number',
      display_type_label: 'Age',
      id: 'age',
      existing: false,
      label: 'Age',
      mandatory: true,
      max_length: 3,
      name: 'age',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'number',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'date',
      display_type_label: 'Date of Birth',
      id: 'DOB',
      existing: false,
      label: 'Date of Birth',
      mandatory: true,
      max_length: 10,
      name: 'DOB',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'date',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'choice',
      display_type_label: 'Grade',
      id: 'grade',
      existing: false,
      label: 'Grade',
      mandatory: true,
      max_length: 50,
      name: 'grade',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'choice',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'phone',
      display_type_label: 'Phone number',
      id: 'phone',
      existing: false,
      label: 'Phone number',
      mandatory: true,
      max_length: 15,
      name: 'phone',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'phone',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'phone',
      display_type_label: 'Mobile number',
      id: 'mobile',
      existing: false,
      label: 'Mobile number',
      mandatory: true,
      max_length: 15,
      name: 'mobile',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'phone',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    },
    {
      active: true,
      dictSysId: '',
      display: true,
      displayValue: '',
      display_type: 'HTML',
      display_type_label: 'I agree to the terms and conditions',
      id: 'terms',
      existing: false,
      label: 'I agree to the terms and conditions',
      mandatory: true,
      max_length: 255,
      name: 'terms',
      prefix: '',
      read_only: false,
      tableLabel: '',
      tableName: '',
      type: 'HTML',
      user_dynamic_default: false,
      value: '',
      sysUpdatedDisplayValue: ''
    }
  ],
  "submit": {
    "label": "Submit",
    "action": "/submit-student-form",
    "method": "POST"
  }
}

const uiActions = [
  {
    name: "Resolve",
    table: "incident",
    order: 100,
    actionName: "resolve_incident",
    application: "Global",
    formButton: true,
    formContextMenu: false,
    formLink: false,
    buttonStyle: "outlined",
    buttonColor: "error",
    listBannerButton: false,
    listBottomButton: false,
    listContextMenu: false,
    listChoice: false,
    listLink: false,
    active: true,
    showInsert: true,
    showUpdate: true,
    client: true,
    listV2Compatible: false,
    listV3Compatible: false,
    overrides: null,
    messages: "",
    comments: "",
    hint: "",
    onClick: "resolveIncident();",
    condition: "new global.IncidentUtils().canResolveIncident(current)",
    script: "cs.showSuccess('Resolve button clicked')"
  },
  {
    name: "Reopen",
    table: "incident",
    order: 110,
    actionName: "reopen_incident",
    application: "Global",
    formButton: true,
    formContextMenu: false,
    formLink: false,
    buttonStyle: "contained",
    buttonColor: "primary",
    listBannerButton: false,
    listBottomButton: false,
    listContextMenu: false,
    listChoice: false,
    listLink: false,
    active: true,
    showInsert: false,
    showUpdate: true,
    client: true,
    listV2Compatible: false,
    listV3Compatible: false,
    overrides: null,
    messages: "",
    comments: "",
    hint: "",
    onClick: "onClick();",
    condition: "new global.IncidentUtils().canReopenIncident(current)",
    script: "cs.open('teachersTable')"
  },
  {
    name: "Escalate",
    table: "incident",
    order: 120,
    actionName: "escalate_incident",
    application: "Global",
    formButton: true,
    formContextMenu: true,
    formLink: false,
    buttonStyle: "contained",
    buttonColor: "primary",
    listBannerButton: false,
    listBottomButton: false,
    listContextMenu: false,
    listChoice: false,
    listLink: false,
    active: true,
    showInsert: false,
    showUpdate: true,
    client: true,
    listV2Compatible: false,
    listV3Compatible: false,
    overrides: null,
    messages: "",
    comments: "",
    hint: "Escalate this ticket",
    onClick: "onClick();",
    condition: "new global.IncidentUtils().canEscalateIncident(current)",
    script: "cs.open('typeHead')"
  }
];

const dynamicTableConfig = {
  tableName: "StudentRecords",
  tableId: "student-records",
  description: "Test table with all supported field types",
  lastUpdated: "06-05-2025",
  permissions: "admin",
  columns : [
    { field: "id", headerName: "ID", type: "number", width: 80, align: "left", headerAlign: "left" },
    { field: "fullName", headerName: "Full Name", fieldType: "text", width: 200, align: "left", headerAlign: "left" },
    { field: "email", headerName: "Email", fieldType: "email", width: 200, align: "left", headerAlign: "left" },
    { field: "age", headerName: "Age", fieldType: "number", type: "number", width: 100, align: "left", headerAlign: "left" },
    { field: "gpa", headerName: "GPA", fieldType: "decimal", type: "number", width: 100, align: "left", headerAlign: "left" },
    { field: "dob", headerName: "Date of Birth", fieldType: "date", type: "date", width: 150, align: "left", headerAlign: "left" },
    { field: "loginTime", headerName: "Login Time", fieldType: "time", type: "string", width: 150, align: "left", headerAlign: "left" },
    { field: "lastSeen", headerName: "Last Seen", fieldType: "datetime-local", type: "string", width: 180, align: "left", headerAlign: "left" },
    { field: "active", headerName: "Is Active?", fieldType: "True/False", type: "boolean", width: 120, align: "left", headerAlign: "left" },
    { field: "phone", headerName: "Phone", fieldType: "phone", type: "string", width: 160, align: "left", headerAlign: "left" },
    {
      field: "grade",
      headerName: "Grade",
      fieldType: "choice",
      type: "singleSelect",
      width: 150,
      align: "left",
      headerAlign: "left",
    },
    { field: "bio", headerName: "Bio (HTML)", fieldType: "HTML", type: "string", width: 250, align: "left", headerAlign: "left" }
  ],  
};

const dynamicTableData = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john@example.com",
    age: 20,
    gpa: 3.8,
    dob: "2004-04-20",
    loginTime: "08:30",
    lastSeen: "2025-05-05T15:45",
    active: true,
    phone: "+1 234 567 8901",
    grade: "Class I",
    bio: "<p>Enjoys <b>coding</b> and robotics.</p>",
  },
  {
    id: 2,
    fullName: "Jane Smith",
    email: "jane@example.com",
    age: 22,
    gpa: 3.5,
    dob: "2003-09-12",
    loginTime: "09:45",
    lastSeen: "2025-05-06T10:00",
    active: false,
    phone: "+1 555 234 9999",
    grade: "Class II",
    bio: "<p>Loves <i>art</i> and design.</p>",
  }
];


export default function RecordPage() {
      const searchParams = useSearchParams();
      const { recordDetails } = useRecordContext();
      const {recordId} = useParams<{ recordId: string }>()   
      const [activeContent,setActiveContent] = useState(`__details__`)
      const [isTreeViewOpen,setIsTreeViewOpen] = useState(true);
      const [pageLayout,setPageLayout] = useState('tabs')
      const [customTabs,setCustomTabs] = useState<any>([]);
      const [treeViewPanelWidth,setTreeViewPanelWidth] = useState(300);
      const isNew = searchParams.get('isNew') === 'true';
      const SCHOOL_MODULES = [
        {
          id: "__details__",
          name: "Details",
          type: "Module",
          value: `studentsForm`
        },
        {
          id: "students",
          name: "Students Management",
          type: "Group",
          children: [
            { id: "student-enrollment", name: "Student Enrollment", type: "Module", value: "students", },
            { id: "student-attendance", name: "Attendance Tracking", type: "Module", value: "students", },
            { id: "student-performance", name: "Performance Reports", type: "Module", value: "students", },
          ],
        },
        {
          id: "teachers",
          name: "Teachers Management",
          type: "Group",
          children: [
            { id: "teacher-schedule", name: "Class Schedules", type: "Module", value: "teachers", },
            { id: "teacher-attendance", name: "Attendance Management", type: "Module", value: "teachers", },
            { id: "teacher-performance", name: "Performance Evaluation", type: "Module", value: "teachers", },
          ],
        },
        {
          id: "classes",
          name: "Classroom Management",
          type: "Group",
          children: [
            { id: "class-assignments", name: "Assignments & Homework", type: "Module", value: "classes", },
            { id: "sections", name: "Sections", type: "Module", value: "sections", },
            { id: "timeTable", name: "Time Table", type: "Module", value: "timeTable", },
          ],
        },
        {
          id: "subjects",
          name: "Subjects & Exams",
          type: "Group",
          children: [
            { id: "exam-schedule", name: "Exam Scheduling", type: "Module", value: "subjects", },
            { id: "exam-results", name: "Results & Grading", type: "Module", value: "subjects", },
          ],
        },
        {
          id: "customRecords",
          name: "Custom Records",
          type: "Group",
          children: [
            { id: "custom-record", name: "Custom Records", type: "Module", value: "customRecord", },
          ],
        },
        {
          id: "announcementRecords",
          name: "Announcements",
          type: "Group",
          children: [
            { id: "anouncements", name: "Announcement", type: "Module", value: "announcement", },
          ],
        },
        {
          id: "uiActions",
          name: "UI Actions",
          type: "Group",
          children: [
            { id: "ui-action", name: "UI Action", type: "Module", value: "uiAction", },
          ],
        },
      ];
      const panelWidth = {
        width:'100%',
        display:'grid',
        gridTemplateColumns: `${isTreeViewOpen?`${treeViewPanelWidth}px`:"0px"} 2fr`
      }

      useEffect(()=>{
        if (['sections','timeTable','tableDesigner','customRecord','announcements'].includes(recordId)) {
          setPageLayout('tabs')
          switch (recordId) {
            case 'sections':
              setCustomTabs(sectionsRecordTabs)
              break;
            case 'timeTable':
              setCustomTabs(timeTableRecordTabs)     
              break;
            case 'tableDesigner':
              setCustomTabs(tableDesignerRecordTabs);
              break;
            case 'customRecord':
              setCustomTabs(customRecordTabs);     
              break;
            case 'announcements':
              setCustomTabs(announcementsTabs)
            default:

          }
        }
        else {
          setPageLayout('treeView')
        }
      },[recordId])

      const timeTableRecordTabs = [
        {
          name: "details",
          label: "Details",
          component: <DetailsTab activeContent={activeContent} />,
        },
        {
          name: "days",
          label: "Day's",
          component: <TimeTableDayConfigForm />,
        },
        {
          name: "holidays",
          label: "Holidays",
          component: <TimeTableHolidayForm />,
        },
        {
          name: "period",
          label: "Period",
          component: <TimeTablePeriodForm />,
        },
      ]

      const sectionsRecordTabs = [
        {
          name: "adminTimeTable",
          label: "Time table",
          component:<TimeTableDesignerProvider><TimeTableDesigner /></TimeTableDesignerProvider> ,
        },
        {
          name: "details",
          label: "Details",
          component: <EmailForm />,
        },
      ];

      const customRecordTabs = [
        {
          name: "details",
          label: "Details",
          component: <DetailsTab activeContent={activeContent} />,
        },
        {
          name: "list",
          label: "List",
          component: <DynamicTable tableConfig={dynamicTableConfig} tableData={dynamicTableData} />,
        },
      ];

      const announcementsTabs = [
        {
          name: "details",
          label: "Details",
          component: <DetailsTab activeContent={activeContent} />,
        },
      ]

      const tableDesignerRecordTabs = [
        {
          name: "details",
          label: "Details",
          component: <DetailsTab activeContent={activeContent} />,
        },
        {
          name: "tableDesigner",
          label: "Table Designer",
          component: <TableDesigner/>,
        },
        {
          name: "tableScripts",
          label: "Table Scripts",
          component: <ClientScriptsTable/>,
        },
      ];

  return (
    <>
    <div
      className={styles.container}
    >

      <CustomBreadcrumbs classNames={styles.breadcrumbs} />

      <Content
        pageLayout={pageLayout}
        recordName={recordDetails.recordName}
      />

      {pageLayout === 'treeView' ? (
        <div  className={styles.treeViewWrapper}>
        <div style={panelWidth}>

          <div className={`${styles.leftPanel} ${styles.scrollbarHide}`}>
            <CustomTreeViewComponent
              data={SCHOOL_MODULES}
              activeContent={activeContent}
              setActiveContent={setActiveContent}
            />
          </div>

          <div className={styles.mainArea}>
            <div className={styles.mainContent}>
              <div className={styles.innerContent}>
                <TablesSuperComponent name={activeContent} />
                <FormsSuperComponent name={activeContent} />
              </div>
            </div>
            <AppRightSidebar />
          </div>

          <SidePanelToggleButton isOpen={isTreeViewOpen} handleClick={()=>setIsTreeViewOpen(!isTreeViewOpen)} onResize={(w)=>setTreeViewPanelWidth(w)} minWidth={300} maxWidth={600} toggleButtonStyles={{left:isTreeViewOpen?`${treeViewPanelWidth}px`:'0px',top:'50%',transform:'translateX(-50%)'}} indicatorBarStyles={{left:'0px'}}/>
        </div>
      </div>
      ) : (
        <div className={`${styles.tabsContainer} ${styles.scrollbarHide}`}>
          <CustomTabsComponent customTabs={customTabs} />
        </div>
      )}
    </div>
    </>
  )
}



function DetailsTab({activeContent}:{activeContent:string}) {

    return (
      <div className={styles.formsContainer}>
  <div className={styles.formsLeftPanel}>
    <div className={styles.formsContent}>
      <FormsSuperComponent name={activeContent} />
    </div>
  </div>
  <div className={styles.formsRightSidebar}>
    <AppRightSidebar />
  </div>
</div>

    )
  }