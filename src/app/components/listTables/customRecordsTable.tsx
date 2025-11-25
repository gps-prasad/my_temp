import CustomTable from '../customTable';


const tableConfig = {
    tableName: "customRecord",
    tableId: "custom_records_table",
    description: "List of user-created custom records",
    lastUpdated: "2025-05-06T10:00:00Z",
    permissions: "admin",
    columns: [
      { field: 'id', headerName: 'Record ID', width: 100, },
      { field: 'recordName', headerName: 'Record Name', width: 250, },
      { field: 'createdBy', headerName: 'Created By', width: 200, },
      { field: 'createdAt', headerName: 'Created Date', width: 180, },
      { field: 'lastUpdated', headerName: 'Last Updated',},
      { field: 'status', headerName: 'Status', width: 150,},
    ]
  }
  
  
const rows = [
{
    id: 1,
    recordName: 'Admission Form - Spring',
    createdBy: 'Alice Johnson',
    createdAt: new Date('2025-04-10'),
    lastUpdated: new Date('2025-04-15'),
    status: 'Submitted',
},
{
    id: 2,
    recordName: 'Student Survey 2025',
    createdBy: 'Bob Lee',
    createdAt: new Date('2025-03-20'),
    lastUpdated: new Date('2025-04-01'),
    status: 'Draft',
},
{
    id: 3,
    recordName: 'Health Declaration Form',
    createdBy: 'Charlie Brown',
    createdAt: new Date('2025-02-15'),
    lastUpdated: new Date('2025-03-01'),
    status: 'Approved',
},
{
    id: 4,
    recordName: 'Course Feedback',
    createdBy: 'Diana Evans',
    createdAt: new Date('2025-04-05'),
    lastUpdated: new Date('2025-04-18'),
    status: 'Submitted',
},
{
    id: 5,
    recordName: 'Library Registration',
    createdBy: 'Ethan King',
    createdAt: new Date('2025-04-22'),
    lastUpdated: new Date('2025-04-25'),
    status: 'Draft',
},
];
  
  
export default function CustomRecordsTable() {
  return (
    <>
      <CustomTable tableConfig={tableConfig} tableData={rows}/>
    </>
  );
}
