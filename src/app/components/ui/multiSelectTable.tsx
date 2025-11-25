import * as React from 'react';
import Box from '@mui/material/Box';
import {Button} from '@mui/material'
import {
  GridRowsProp,
  DataGrid,
  GridColDef,
  GridToolbarContainer,
  GridRowSelectionModel,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { alpha, Checkbox } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import GridListFilters from '../gridListFilters';

type ExtendedGridColDef = GridColDef & {
  fieldType?: string;
  options?: { label: string; value: string }[];
};


type TableConfig = {
  tableName: string;
  tableId: string;
  description: string;
  lastUpdated: string;
  permissions: string;
  columns:ExtendedGridColDef[];
};

function EditToolbar(props: {tableConfig: TableConfig, setRows: (newRows: (oldRows: readonly GridValidRowModel[]) => readonly GridValidRowModel[]) => void,filters: {field:string,fieldType:string,operator:string,value:string}[],setFilters: React.Dispatch<React.SetStateAction<{field:string,fieldType:string,operator:string,value:string}[]>>}) {
  const {tableConfig,setRows,filters,setFilters} = props;
  const [open,setOpen] = React.useState(false);
  const handleToggleFilter = () => {
    if (open) setOpen(false);
    else setOpen(true);
    if (filters.length === 0) setFilters([{field:'',fieldType:'',operator:'',value:''}])
  }

  return (
    <GridToolbarContainer style={{padding:'0px'}}>
    <div className='flex w-[100%] justify-between items-center border border-l-0 border-r-0 border-gray-300 p-2 w-[100%]'>
      <div>
        <Button size='small' variant='text' onClick={handleToggleFilter} startIcon={<FilterAltIcon/>}>Filter</Button>
      </div>
    </div>
    {open?<GridListFilters tableConfig={tableConfig} setRows={setRows} filters={filters} setFilters={setFilters} setOpen={setOpen}/> : null}
    </GridToolbarContainer>
  );
}

export default function MultiSelectTable({tableConfig,tableData,selectedRows,setSelectedRows}:{tableConfig:any,tableData:GridRowsProp,selectedRows:GridRowSelectionModel,setSelectedRows:React.Dispatch<React.SetStateAction<GridRowSelectionModel>>}) {
  const theme = useTheme()
  const [rows, setRows] = React.useState(tableData);
  const [filters,setFilters] = React.useState<{field:string,fieldType:string,operator:string,value:string}[]>([{field:'',fieldType:'',operator:'',value:''}])

  const handleSelectionChange = (selection:GridRowSelectionModel) => {
    setSelectedRows(selection);
    const selectedRows = rows.filter((row) => selection.includes(row.id));
    console.log(selection)
  };
  
  function parseTableConfig(columns: ExtendedGridColDef[]) {
    return columns.map((column) => {
      column.width = column.width || 200;
      column.editable = column.editable ?? false;
      column.align = column.align || 'left';
      column.headerAlign = column.headerAlign || 'left';
  
      switch (column.fieldType) {
        case 'date':
          column.valueGetter = (params:any) => params.value ? new Date(params.value).toLocaleString() : new Date();
          break
        case 'datetime-local':
          column.valueGetter = (params:any) => params.value ? new Date(params.value).toLocaleString() : new Date();
          break
        case 'time':
          column.valueGetter = (params:any) => params.value ? new Date(params.value).toLocaleString() : new Date();
          break;
  
        case 'True/False':
          column.renderCell = (params) => (params.value === true || params.value === 'true' ? '✔️' : '❌');
          break;
  
        case 'email':
          column.renderCell = (params) => (
            <a href={`mailto:${params.value}`}>{params.value}</a>
          );
          break;
  
        case 'phone':
          column.renderCell = (params) => (
            <a href={`tel:${params.value}`}>{params.value}</a>
          );
          break;
  
        case 'choice':
          column.renderCell = (params) => {
            const option = column.options?.find((opt: any) => opt.value === params.value);
            return option ? option.label : params.value;
          };
          break;
  
        case 'HTML':
          column.renderCell = (params) => (
            <div dangerouslySetInnerHTML={{ __html: params.value || '' }} />
          );
          break;
  
        case 'decimal':
          column.valueFormatter = (params:any) => parseFloat(params.value).toFixed(2);
          break;
  
        default:
          // Default to just raw value
          break;
      }
  
      return column;
    });
  }
  

  const col = parseTableConfig(tableConfig.columns)
  

  return (
    <div style={{height:'100%'}} className='w-[100%] overflow-auto max-h-[100%]'>
    <div className="overflow-x-auto h-[100%]">
    <Box
      sx={{
        height: '100%',
        width: '100%',
        '& .actions': {
          color: 'text.secondary',
        },
        '& .textPrimary': {
          color: 'text.primary',
        },
      }}
    >
      <DataGrid
        rows={rows}
        checkboxSelection
        disableRowSelectionOnClick
        style={{border:'0px', padding:'0px'}}
        columnHeaderHeight={40}
        sx={{'& .MuiDataGrid-columnHeaders': {
          fontSize: 16,
        },
        "& .MuiDataGrid-menuIcon":{
          display: 'none'
        },
        '& .MuiDataGrid-columnHeader, & .MuiDataGrid-filler': {
          backgroundColor:'white',
          border:'none !important'
        },
        '& .MuiDataGrid-columnHeader:hover, & .MuiDataGrid-filler:hover': {
          "& .MuiDataGrid-columnSeparator":{
            color:'var(--mui-palette-TableCell-border)'
          },
        },
        "& .MuiDataGrid-columnHeaderTitle": {
          fontWeight:800
        },
        "& .MuiDataGrid-columnSeparator":{
          color:'white'
        },
        "& .MuiGrid-container":{
          border: '0px'
        },
        '& .MuiDataGrid-cell, & .MuiDataGrid-withBorderColor, & .MuiDataGrid-filler > div' : {
          border:'0px',
        },
        '& .MuiDataGrid-row:nth-child(even)':{
          backgroundColor: 'rgba(0,0,0,0.03)',
        },
        '& .MuiDataGrid-row.Mui-selected': {
          backgroundColor: alpha(theme.palette.primary.light,0.2)
        },
        '& .MuiDataGrid-row:hover': {
          backgroundColor:alpha(theme.palette.primary.light,0.1),
          cursor:'pointer'
        },
        '& .MuiCheckbox-root .MuiSvgIcon-root' : {
          width : '18px',
          height : '18px'
        },
      }}
        columns={col}
        rowHeight={35}
        slots={{ toolbar: EditToolbar,
          baseCheckbox: (props) => (
            <Checkbox
              {...props}
              indeterminateIcon={
                <CheckBoxIcon />
              }
            />
          ),
         }}
        slotProps={{
          toolbar: { tableConfig:tableConfig,setRows,setFilters, filters },
          loadingOverlay: {
            variant: 'linear-progress',
            noRowsVariant: 'linear-progress',
          },
        }}
        onRowSelectionModelChange={handleSelectionChange}
      />
    </Box>
    </div>
  </div>
  );
}
