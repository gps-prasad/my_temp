'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import {
  GridRowsProp,
  DataGrid,
  GridColDef,
  GridToolbarContainer,
  GridSlotProps,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarExport,
  useGridApiContext,
  GridRenderEditCellParams,
  GridRowId,
  GridRowModesModel,
  GridEventListener,
  GridRowEditStopReasons,
  GridRowModes,
  GridRowModel,
  GridSaveAltIcon,
} from '@mui/x-data-grid';
import {
  randomArrayItem,
  randomId,
} from '@mui/x-data-grid-generator';
import { alpha, IconButton, MenuItem, Select, Stack, Tooltip, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useTheme } from '@mui/material/styles';
import { GridActionsCellItem } from '@mui/x-data-grid';
import { EnlargeIcon } from '@/app/svg_icons/icons';
import CustomModal from '../../customModal';
import DropdownDesignerForm from './forms';
import { ColumnFieldSchemaType } from '@/app/types/tableDesigner';
import CustomSelect from '@/app/components/forms/customSelect';
import SearchIcon from '@mui/icons-material/Search';
import styles from './tableDesigner.module.css';
import CustomTextField from '@/app/components/forms/customTextField';
import { useState } from 'react';
import { formatDate } from '@/app/utils/dateUtils';


const roles = ['Market', 'Finance', 'Development'];
const randomRole = () => {
  return randomArrayItem(roles);
};

declare module '@mui/x-data-grid' {
    interface ToolbarPropsOverrides {
      handleAddRow : ()=>void,
      setRows: (newRows: (oldRows: GridRowsProp) => GridRowsProp) => void;
      setRowModesModel: (
        newModel: (oldModel: GridRowModesModel) => GridRowModesModel,
      ) => void;
    }
  }


type TableConfig = {
  tableName: string;
  tableId: string;
  description: string;
  lastUpdated: string;
  permissions: string;
  columns:GridColDef[];
};

const FIELD_TYPES = [
  'text',       
  'text-area',     
  'number',       
  'date', 
  'datetime-local',
  'time',        
  'True/False',        
  'email',
  'phone',
  'choice',
  'HTML',
  'URL'
];

function TypeSelectEditCell(props: GridRenderEditCellParams) {
  const { id, field, value } = props;
  const apiRef = useGridApiContext();

  const handleChange = (event: any) => {
    apiRef.current.setEditCellValue({ id, field, value: event.target.value });
  };

  return (
    <CustomSelect
      value={value || ''}
      onChange={handleChange}
      autoFocus
      fullWidth
      variant="standard"
    >
      {FIELD_TYPES.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </CustomSelect>
  );
}


function EditToolbar(props: GridSlotProps['toolbar']) {
    const theme = useTheme()
    const { tableConfig } = props;
    const router = useRouter();

    const { setRows, setRowModesModel } = props;

    const handleAddRow = () => {
      const id = randomId();
      setRows((oldRows) => [
        ...oldRows,
        { id, name: '', age: '', role: '', isNew: true },
      ]);
      setRowModesModel((oldModel) => ({
        ...oldModel,
        [id]: { mode: GridRowModes.Edit, fieldToFocus: 'name' },
      }));
    };
  
    return (
      <GridToolbarContainer style={{padding:'0px'}}>
      <div className='flex w-[100%] justify-between' style={{padding:'12px 0px'}}>
        <div>
            <div className={styles.titleContainer}> {tableConfig.tableName} <span className={styles.tag}>34</span></div>
            <p className='text-xs mt-2'>Last Updated : {formatDate(tableConfig.lastUpdated)}</p>
        </div>
        <Stack direction="row" spacing={1} alignItems={'center'}>
        <Tooltip title="Add row">
        <IconButton onClick={handleAddRow}>
          <AddIcon fontSize="small" />
        </IconButton>
      </Tooltip>
        </Stack>
      </div>
      </GridToolbarContainer>
    );
  }

  const data: GridRowsProp = [
    {
      id: 1,
      headerName: "Username",
      fieldType: "Text",
      maxLength: 30,
      defaultValue: "",
      display: true,
      required: true,
      choices: [],
      minValue: 0,
      maxValue: 0,
      includeTime: true
    },
    {
      id: 2,
      headerName: "Email",
      fieldType: "Email",
      maxLength: 50,
      defaultValue: "user@example.com",
      display: true,
      required: true,
      choices: [],
      minValue: 0,
      maxValue: 0,
      includeTime: true
    },
    {
      id: 3,
      headerName: "Age",
      fieldType: "Number",
      maxLength: 3,
      defaultValue: "18",
      display: true,
      required: true,
      choices: [],
      minValue: 0,
      maxValue: 0,
      includeTime: true
    },
    {
      id: 4,
      headerName: "Is Admin",
      fieldType: "Checkbox",
      maxLength: 1,
      defaultValue: "false",
      display: false,
      required: true,
      choices: [],
      minValue: 0,
      maxValue: 0,
      includeTime: true
    },
    {
      id: 5,
      headerName: "Join Date",
      fieldType: "Date",
      maxLength: 10,
      defaultValue: "01-01-2024",
      display: true,
      required: true,
      choices: [],
      minValue: 0,
      maxValue: 0,
      includeTime: true
    }
  ];
  
  

export default function TableDesigner() {
  const theme = useTheme()
  const [rows, setRows] = React.useState(data);
  const [rowModesModel, setRowModesModel] = React.useState<GridRowModesModel>({});
  const [isModalOpen,setIsModalOpen] = React.useState(false);
  const [modalFields,setModalFields] = React.useState<ColumnFieldSchemaType | undefined>()
  const formRef = React.useRef<HTMLFormElement>(null);
  const [filters,setFilters] = useState({})
  const [isFiltersOpen,setIsFiltersOpen] = useState(false);
  const filterTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const [selectedRowId, setSelectedRowId] = React.useState(null);


  const onCancelPopup = () => {
    
    setIsModalOpen(false)
  }
  

  const onSavePopup = () => {
    if (formRef.current) {
      formRef.current?.requestSubmit()
    }
    setIsModalOpen(false)
  }

  const handleRowEditStop: GridEventListener<'rowEditStop'> = (params, event) => {
    if (params.reason === GridRowEditStopReasons.rowFocusOut) {
      event.defaultMuiPrevented = true;
    }
  };

  const handleEditClick = (id: GridRowId) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  const handleSaveClick = (id: GridRowId) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
  };

  const handleDeleteClick = (id: GridRowId) => () => {
    setRows(rows.filter((row) => row.id !== id));
  };

  const handleCancelClick = (id: GridRowId) => () => {
    setRowModesModel({
      ...rowModesModel,
      [id]: { mode: GridRowModes.View, ignoreModifications: true },
    });

    const editedRow = rows.find((row) => row.id === id);
    if (editedRow!.isNew) {
      setRows(rows.filter((row) => row.id !== id));
    }
  };

  const processRowUpdate = (newRow: GridRowModel) => {
    const updatedRow = { ...newRow, isNew: false };
    setRows(rows.map((row) => (row.id === newRow.id ? updatedRow : row)));
    return updatedRow;
  };

  const handleRowModesModelChange = (newRowModesModel: GridRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

  const handleModalOpen = (row:any) => {
    console.log(row)
    setModalFields(row)
    setIsModalOpen(true)
  }  
  

  const setFiltersData = (field: string, value: string) => {
    if (filterTimeoutRef.current) {
      clearTimeout(filterTimeoutRef.current);
    }

    filterTimeoutRef.current = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        [field]: value,
      }));
    }, 500);
  };

  const filteredRows = rows.filter((row) =>
    Object.entries(filters).every(([key, value]) => {
      if (value === '') return true;
      return String(row[key]).toLowerCase().includes(String(value).toLowerCase());
    })
  );

  const handleRowClick = (params:any) => {
    setSelectedRowId(params.id);
  };
  

  const tableConfig:TableConfig = {
    "tableName": "Table Designer",
    "tableId": "tableDesigner",
    "description": "Create your own table",
    "lastUpdated": "2025-03-25T12:34:56Z",
    "permissions": "admin",
    "columns": [
          {
            field: 'filtersToggleBtn',
            headerName: 'Account Active',
            width: 20,
            sortable: false,
            type: 'singleSelect',
            valueOptions: ['true', 'false'],
        
            renderHeader: (params) => (
                <SearchIcon fontSize="small" className={styles.tableHeaderSearchIcon + (isFiltersOpen ? ' ' + styles.isFiltersOpen : '')} onClick={()=>setIsFiltersOpen(prev=>!prev)}/>
            ),
          },
          {
            field: 'headerName',
            headerName: 'Column Label',
            width: 200,
            editable: true,
            sortable: false,
            align: 'left',
            headerAlign: 'left',
            renderHeader:(params) => <strong>
            <p>{params.colDef.headerName}</p>
            {isFiltersOpen && <CustomTextField name={params.colDef.field} onChange={(e:any)=>setFiltersData(params.colDef.field,e.target.value)} onClick={(e:any)=>e.stopPropagation()} className="connect-inputField-sm"/>}
          </strong>
          },
          {
            field: 'fieldType',
            headerName: 'Type',
            width: 200,
            editable: true,
            sortable: false,
            renderEditCell: (params) => <TypeSelectEditCell {...params} />,
            align: 'left',
            headerAlign: 'left',
            renderHeader:(params) => <strong>
            <p>{params.colDef.headerName}</p>
            {isFiltersOpen && <CustomTextField name={params.colDef.field} onChange={(e:any)=>setFiltersData(params.colDef.field,e.target.value)} onClick={(e:any)=>e.stopPropagation()} className="connect-inputField-sm"/>}
          </strong>
          },
          {
            field: 'maxLength',
            headerName: 'Max Length',
            type: 'number',
            width: 200,
            editable: true,
            sortable: false,
            align: 'left',
            headerAlign: 'left',
            renderHeader:(params) => <strong>
            <p>{params.colDef.headerName}</p>
            {isFiltersOpen && <CustomTextField name={params.colDef.field} onChange={(e:any)=>setFiltersData(params.colDef.field,e.target.value)} onClick={(e:any)=>e.stopPropagation()} className="connect-inputField-sm"/>}
          </strong>
          },
          {
            field: "defaultValue",
            headerName: "Default Value",
            width: 200,
            type: "string",
            sortable: false,
            editable: true,
            align: 'left',
            headerAlign: 'left',
            renderHeader:(params) => <strong>
            <p>{params.colDef.headerName}</p>
            {isFiltersOpen && <CustomTextField name={params.colDef.field} onChange={(e:any)=>setFiltersData(params.colDef.field,e.target.value)} onClick={(e:any)=>e.stopPropagation()} className="connect-inputField-sm"/>}
          </strong>
          },
          {
            field: "display",
            headerName: "Display",
            width: 200,
            editable: true,
            sortable: false,
            type: 'singleSelect',
            valueOptions: ['true', 'false'],
            align: 'left',
            headerAlign: 'left',
            renderHeader:(params) => <strong>
            <p>{params.colDef.headerName}</p>
            {isFiltersOpen && <CustomTextField name={params.colDef.field} onChange={(e:any)=>setFiltersData(params.colDef.field,e.target.value)} onClick={(e:any)=>e.stopPropagation()} className="connect-inputField-sm"/>}
          </strong>
          },
          {
            field: "required",
            headerName: "Required",
            width: 200,
            editable: true,
            sortable: false,
            type: 'singleSelect',
            valueOptions: ['true', 'false'],
            align: 'left',
            headerAlign: 'left',
            renderHeader:(params) => <strong>
            <p>{params.colDef.headerName}</p>
            {isFiltersOpen && <CustomTextField name={params.colDef.field} onChange={(e:any)=>setFilters({...filters,[params.colDef.field]:e.target.value})} onClick={(e:any)=>e.stopPropagation()} className="connect-inputField-sm"/>}
          </strong>
          },
          {
            field: 'actions',
            type: 'actions',
            headerName: 'Actions',
            sortable: false,    
            width: 150,
            cellClassName: 'actions',
            renderHeader:(params) => <strong>
            <p className={styles.tableHeaderActions + (isFiltersOpen ? ' ' + styles.isFiltersOpen : '')}>{params.colDef.headerName}</p>
          </strong>,
            getActions: ({ id, row }) => {
              const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;
      
              if (isInEditMode) {
                return [
                  <GridActionsCellItem
                    icon={<SaveIcon />}
                    label="Save"
                    sx = {{
                      color: 'primary.main',
                    }}
                    onClick={handleSaveClick(id)}
                  />,
                  <GridActionsCellItem
                    icon={<CancelIcon />}
                    label="Cancel"
                    className="textPrimary"
                    onClick={handleCancelClick(id)}
                    color="inherit"
                  />,
                ];
              }
      
              return [
                <GridActionsCellItem
                  icon={<EditIcon />}
                  label="Edit"
                  className="textPrimary"
                  onClick={handleEditClick(id)}
                  color="inherit"
                />,
                <GridActionsCellItem
                  icon={<DeleteIcon />}
                  label="Delete"
                  onClick={handleDeleteClick(id)}
                  color="inherit"
                />,
                <GridActionsCellItem
                icon={<EnlargeIcon width='18px' height='18px' />}
                label="More"
                onClick={()=>handleModalOpen(row)}
                color="inherit"
              />,
              ];
            },
          },
    ]
  }
    
  const handleAddRow = () => {
    const id = rows.length ? Math.max(...rows.map(r => Number(r.id))) + 1 : 1;
    setRows([
      ...rows,
      {
        id,
        headerName: '',
        type: '',
        maxLength: 0,
        defaultValue: '',
        display: true,
      },
    ]);
  };
  

  
  function parseTableConfig(columns:GridColDef[]) {
    let newColumns = []
    newColumns = columns.map(column => {
      if (column.type === 'date') {
        column.valueGetter = (value) => value && new Date(value);
        };
        return column
      }
    );
    return newColumns
  }

  const col = parseTableConfig(tableConfig.columns)
  

  return (
    <div style={{height:'100%'}} className='w-[100%] overflow-auto max-h-[100%]'>
    <div className={`overflow-x-auto h-[100%]`}>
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
        rows={filteredRows}
        className={styles.tableDesignerGrid}
        disableColumnMenu
        onRowClick={handleRowClick}
        getRowClassName={(params) =>
          params.id === selectedRowId ? `${styles.selectedRow}` : ''
        }
        sx={{'& .MuiDataGrid-columnHeaders': {
          fontSize: 16,
        },
        "& .MuiDataGrid-menuIcon":{
          display: 'none'
        },
        '& .MuiDataGrid-columnHeader, & .MuiDataGrid-filler': {
          backgroundColor:'white',
          border:'none !important',
          outline:'none !important'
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
        editMode="row"
        rowModesModel={rowModesModel}
        onRowModesModelChange={handleRowModesModelChange}
        onRowEditStop={handleRowEditStop}
        processRowUpdate={processRowUpdate}
        disableRowSelectionOnClick
        slots={{ toolbar: EditToolbar }}
        slotProps={{
          toolbar: { tableConfig:tableConfig, handleAddRow:handleAddRow,setRows, setRowModesModel },
          loadingOverlay: {
            variant: 'linear-progress',
            noRowsVariant: 'linear-progress',
          },
        }}
      />
    </Box>
    </div>
    <CustomModal open={isModalOpen} width={'60%'} height={'80%'} onSave={onSavePopup} onClose={onCancelPopup}>
        <DropdownDesignerForm formRef={formRef} modalFields={modalFields}/>
    </CustomModal>
  </div>
  );
}
