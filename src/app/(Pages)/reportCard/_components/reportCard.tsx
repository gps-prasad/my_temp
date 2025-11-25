"use client"

import SubjectReportTable from "./subjectReportTable";
import ReportCardHeader from "./reportCardHeader";
import AcademicReportTable from "./academicReportTable";
import AttendanceTable from "./attendanceTable";
import { AcademicReportData, AttendanceTableData, EvaluationData, SchoolInfo, StudentInfo } from "../_types";

  const studentInfo:StudentInfo = {
    studentName: 'Prasanth',
    fatherName: 'Prakash',
    motherName: 'Sushma',
    grade: 'II',
    section: 'B',
    rollNo: 3,
  }
  const schoolInfo:SchoolInfo = {
    schoolName: 'Sadhana Infinity',
    subTitle: 'International School',
    motto: '– Leads To Excellence –',
    logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGQ4nZ5Rs9gXOoIVcN4QFeJnm_3rsSgsZ1mw&s',
    termTitle: 'Term-I Report Card',
  }

  const competenciesData:EvaluationData[] = [
    {
      subject: "English",
      rows: ["Listening", "Reading", "Speaking", "Writing"],
      columns: ["Beginner", "Developer", "Achiever"],
      values: {
        Listening: { Achiever: true },
        Reading: { Achiever: true },
        Speaking: { Developer: true },
        Writing: { Developer: true }
      }
    },
    {
      subject: "Hindi",
      rows: ["Listening", "Reading", "Speaking", "Writing"],
      columns: ["Beginner", "Developer", "Achiever"],
      values: {
        Listening: { Developer: true },
        Reading: { Achiever: true },
        Speaking: { Achiever: true },
        Writing: { Developer: true }
      }
    },
    {
      subject: "Mathematics",
      rows: ["Concept Understanding", "Problem Solving", "Application", "Speed & Accuracy"],
      columns: ["Beginner", "Developer", "Achiever"],
      values: {
        "Concept Understanding": { Achiever: true },
        "Problem Solving": { Developer: true },
        "Application": { Developer: true },
        "Speed & Accuracy": { Achiever: true }
      }
    },
    {
      subject: "EVS",
      rows: ["Observation", "Analysis", "Presentation", "Awareness"],
      columns: ["Beginner", "Developer", "Achiever"],
      values: {
        Observation: { Achiever: true },
        Analysis: { Developer: true },
        Presentation: { Developer: true },
        Awareness: { Achiever: true }
      }
    },
    {
      subject: "ICT",
      rows: ["Typing", "Internet Usage", "MS Office", "Digital Citizenship"],
      columns: ["Beginner", "Developer", "Achiever"],
      values: {
        Typing: { Developer: true },
        "Internet Usage": { Developer: true },
        "MS Office": { Achiever: true },
        "Digital Citizenship": { Achiever: true }
      }
    }
  ];

  const academicReport: AcademicReportData = {
    title: "ACADEMIC REPORT 2018-19",
    columns: ["CT I 10", "CT II 10", "TERM - I 30", "CT III 10", "CT IV 10", "TERM II 30", "Overall Grade"],
    subjects: [
      { name: "English", grades: ["A2", "", "A1", "B1", "A2", "A1", "A1"] },
      { name: "Hindi/Telugu", grades: ["A1", "", "A1", "", "", "A1", "A1"] },
      { name: "Mathematics", grades: ["A1", "", "A1", "", "", "A1", "A1"] },
      { name: "EVS", grades: ["A1", "", "A1", "A1", "", "A1", "A1"] },
      { name: "ICT", grades: ["", "", "A1", "", "", "A2", "A1"] }
    ]
  };

  const attendanceData: AttendanceTableData = {
    columns: ["TERM-I", "TERM-II", "Total"],
    rows: [
      { label: "No. of days present", values: [62, 88, 150] },
      { label: "No. of working days", values: [64, 94, 162] }
    ]
  };
  
  

export default function ReportCard() {
    
    return (
        <div className="mx-auto max-w-3xl">
            <ReportCardHeader studentInfo={studentInfo} schoolInfo={schoolInfo}/>
            <AcademicReportTable data={academicReport}/>
            <AttendanceTable data={attendanceData}/>
            {competenciesData.map((data, index) => (
                <SubjectReportTable key={index} data={data}/>
            ))}
        </div>
    );
};