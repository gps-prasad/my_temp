import CustomTable from '../customTable';


const tableConfig = {
  "tableName": "classes",
  "tableId": "classes_table",
  "description": "Classes table",
  "lastUpdated": "2025-03-25T12:34:56Z",
  "permissions": "admin",
  "columns": [
    { field: 'id', headerName: 'Class ID', width: 100 },
    { field: 'className', headerName: 'Class Name', width: 200 },
    { field: 'subject', headerName: 'Subject', width: 200 },
    { field: 'teacher', headerName: 'Teacher', width: 200 },
  ]
}

const rows = [
  { id: 1, className: 'Math 101', subject: 'Math', teacher: 'Alice Johnson' },
  { id: 2, className: 'English 101', subject: 'English', teacher: 'Bob Lee' },
  { id: 3, className: 'History 101', subject: 'History', teacher: 'Charlie Brown' },
  { id: 4, className: 'Science 101', subject: 'Science', teacher: 'David Wright' },
  { id: 5, className: 'Art 101', subject: 'Art', teacher: 'Emily Green' },
];

export default function ClassesTable() {
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
