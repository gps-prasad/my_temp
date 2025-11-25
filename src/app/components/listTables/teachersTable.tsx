import { useRouter } from 'next/navigation';
import CustomTable from '../customTable';

const tableConfig = {
  "tableName": "teachers",
  "tableId": "teachers_table",
  "description": "Teachers table",
  "lastUpdated": "2025-04-08T12:34:56Z",
  "permissions": "admin",
  "columns": [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'subject', headerName: 'Subject', width: 200 },
    { field: 'experience', headerName: 'Experience (years)', width: 200 },
  ]
}


const rows = [
  { id: 1, name: 'Alice Johnson', subject: 'Math', experience: 10 },
  { id: 2, name: 'Bob Lee', subject: 'English', experience: 8 },
  { id: 3, name: 'Charlie Brown', subject: 'History', experience: 15 },
  { id: 4, name: 'David Wright', subject: 'Science', experience: 5 },
  { id: 5, name: 'Emily Green', subject: 'Art', experience: 12 },
];

export default function TeachersTable() {
   const router = useRouter(); 
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
