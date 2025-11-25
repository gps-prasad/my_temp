import { GridColType } from '@mui/x-data-grid';
import CustomTable from '../customTable';


const tableConfig = {
    "tableName": "sections",
    "tableId": "sections_table",
    "description": "Class Sections table",
    "lastUpdated": "2025-04-08T12:34:56Z",
    "permissions": "admin",
    "columns": [
      { field: 'id', headerName: 'Section ID', width: 150, type: 'string' as GridColType },
      { field: 'sectionName', headerName: 'Section Name', width: 200,  type: 'string' as GridColType  },
      { field: 'gradeLevel', headerName: 'Grade Level', width: 150,  type: 'string' as GridColType  },
      { field: 'homeroomTeacher', headerName: 'Homeroom Teacher', width: 250,  type: 'string' as GridColType  }
    ]
  };
  
  const rows = [
    { id: 1, sectionName: 'A', gradeLevel: 'Grade 6', homeroomTeacher: 'Ms. Johnson' },
    { id: 2, sectionName: 'B', gradeLevel: 'Grade 6', homeroomTeacher: 'Mr. Smith' },
    { id: 3, sectionName: 'A', gradeLevel: 'Grade 7', homeroomTeacher: 'Mrs. Lee' },
    { id: 4, sectionName: 'B', gradeLevel: 'Grade 7', homeroomTeacher: 'Mr. Brown' },
    { id: 5, sectionName: 'A', gradeLevel: 'Grade 8', homeroomTeacher: 'Ms. Davis' }
  ];
  

export default function SectionsTable() {
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
