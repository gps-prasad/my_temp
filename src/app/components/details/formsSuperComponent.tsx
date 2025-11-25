import React from 'react';
import StudentForm from './students';
import TeacherForm from './teachers';
import ClassesForm from './classes';
import SubjectsForm from './subjects';
import TimeTable from './timeTable';
import TableDesigner from './tableDesigner';
import AnnouncementsForm from './announcement';
import UIActionForm from './uiAction';
interface FormsSuperComponentProps {
  name: string;
}

export default function FormsSuperComponent({ name }: FormsSuperComponentProps) {
  const renderForm = () => {
    switch (name) {
      case 'studentsForm':
        return <StudentForm />;
      case 'teachersForm':
        return <TeacherForm />;
      case 'classesForm':
        return <ClassesForm />;
      case 'subjectsForm':
        return <SubjectsForm />;
      case 'timeTableForm':
        return <TimeTable/>
      case 'tableDesignerForm':
        return <TableDesigner/>
      case 'announcementsForm':
        return <AnnouncementsForm/>
      case 'uiActionForm':
        return <UIActionForm/>
      default:
        return null;
    }
  };

  return <>{renderForm()}</>;
}
