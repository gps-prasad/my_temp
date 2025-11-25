import { GridColDef } from '@mui/x-data-grid';
import CustomTable from '../customTable';

const tableConfig = {
  "tableName": "table_scripts",
  "tableId": "table_scripts_table",
  "description": "Configuration and details for various table scripts",
  "lastUpdated": "2025-07-12T10:00:00Z", 
  "permissions": "admin", 
  "columns": [
    { field: 'id', headerName: 'ID', type: 'number' as GridColDef['type'], width: 90 },
    { field: 'scriptName', headerName: 'Script Name', type: 'string' as GridColDef['type'], width: 200 },
    { field: 'tableId', headerName: 'Table ID', type: 'string' as GridColDef['type'], width: 150 },
    { field: 'formId', headerName: 'Form ID', type: 'string' as GridColDef['type'], width: 150 },
    { field: 'createdDate', headerName: 'Created Date', type: 'date' as GridColDef['type'], width: 180 },
    { field: 'lastModified', headerName: 'Last Modified', type: 'date' as GridColDef['type'], width: 180 },
    { field: 'isActive', headerName: 'Is Active', type: 'boolean' as GridColDef['type'], width: 120 },
  ]
};

const rows = [
  { id: 1, scriptName: 'Validate Email Format', tableId: 'users', formId: 'user_registration', createdDate: '2024-01-10', lastModified: '2024-03-01', isActive: true },
  { id: 2, scriptName: 'Auto-Populate Order Date', tableId: 'orders', formId: 'new_order', createdDate: '2024-02-15', lastModified: '2024-02-15', isActive: true },
  { id: 3, scriptName: 'Calculate Total Price', tableId: 'order_items', formId: 'order_item_entry', createdDate: '2023-11-20', lastModified: '2024-05-10', isActive: true },
  { id: 4, scriptName: 'Archive Old Records', tableId: 'logs', formId: '', createdDate: '2023-09-01', lastModified: '2024-06-20', isActive: false },
  { id: 5, scriptName: 'Notify Admin on Error', tableId: 'errors', formId: '', createdDate: '2024-04-05', lastModified: '2024-04-05', isActive: true },
];

export default function ClientScriptsTable() {

  return (
    <CustomTable tableConfig={tableConfig} tableData={rows} />
  );
}
