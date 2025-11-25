import React from 'react';
import StudentsTable from './studentsTable';
import TeachersTable from './teachersTable';
import ClassesTable from './classesTable';
import SubjectsTable from './subjectsTable';
import SectionsTable from './sectionsTable';
import TimeTableTable from './timeTableTable';
import CustomRecordsTable from './customRecordsTable';
import AnnouncementsTable from './announcements';
import CalendarEventsTable from './calendarTable';
import LearningPlansTable from './learningPlansTable';
import AttendanceTable from './attendanceTable';
import QuestionsTable from './questionsTable';
import QuestionPapersTable from './questionPapers';
import ExamsTable from './examsTable';
interface TablesSuperComponentProps {
  name: string;
}

export default function TablesSuperComponent({ name }: TablesSuperComponentProps) {
  const renderTable = () => {
    switch (name) {
      case 'students':
        return <StudentsTable />;
      case 'teachers':
        return <TeachersTable />;
      case 'classes':
        return <ClassesTable />;
      case 'calendar':
        return <CalendarEventsTable />;
      case 'learningPlans':
        return <LearningPlansTable />;
      case 'attendance':
        return <AttendanceTable />;
      case 'questions':
        return <QuestionsTable />;
      case 'questionPapers':
        return <QuestionPapersTable />;
      case 'exams':
        return <ExamsTable />;
      case 'subjects':
        return <SubjectsTable />;
      case 'sections':
        return <SectionsTable />;
      case 'timeTable':
        return <TimeTableTable />;
      case 'customRecord':
        return <CustomRecordsTable />
      case 'announcements':
        return <AnnouncementsTable/>
      default:
        return null;
    }
  };

  return <>{renderTable()}</>;
}
