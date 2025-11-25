import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
} from '@mui/x-data-grid';
import { Stack, useTheme } from '@mui/material'; // useTheme is still needed for dynamic color calculation in DataGrid sx prop
import { useRouter } from 'next/navigation';
import Styles from './component11.module.css'; // Import the CSS module
import { GridValidRowModel } from '@mui/x-data-grid';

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

declare module '@mui/x-data-grid' {
  interface ToolbarPropsOverrides {
    tableConfig : TableConfig,
    setRows: (newRows: (oldRows: readonly GridValidRowModel[]) => readonly GridValidRowModel[]) => void,
    setFilters: React.Dispatch<React.SetStateAction<{field:string,fieldType:string,operator:string,value:string}[]>>
    filters: {field:string,fieldType:string,operator:string,value:string}[],
  }
}

function EditToolbar(props: GridSlotProps['toolbar']) {
  const { tableConfig,setRows,setFilters,filters } = props;
  const router = useRouter();
  const handleClick = () => {
    router.push('/List/addRecord');
  };

  return (
    <GridToolbarContainer className={Styles.dyntToolbarContainer}>
      <div className={Styles.dyntToolbarContent}>
        <div>
          <div className={Styles.dyntTableName}>
            {' '}
            {tableConfig.tableName}{' '}
            <span className={Styles.dyntTableNameCount}>34</span>
          </div>
          <p className={Styles.dyntLastUpdated}>
            Last Updated : {tableConfig.lastUpdated}
          </p>
        </div>
        <Stack direction="row" spacing={1} className={Styles.dyntToolbarStack}>
          {tableConfig.permissions === 'admin' && (
            <Button
              color="primary"
              variant="contained"
              size="small"
              startIcon={<AddIcon />}
              onClick={handleClick}
            >
              ADD NEW
            </Button>
          )}
          <GridToolbarFilterButton slotProps={{ button: { variant: 'outlined' } }} />
          <GridToolbarColumnsButton slotProps={{ button: { variant: 'outlined' } }} />
          <GridToolbarExport slotProps={{ button: { variant: 'outlined' } }} />
        </Stack>
      </div>
    </GridToolbarContainer>
  );
}

export default function DynamicTable({tableConfig,tableData}:{tableConfig:any,tableData:GridRowsProp}) {
  const router = useRouter();
  const theme = useTheme()
  const [rows, setRows] = React.useState(tableData);
  
  function parseTableConfig(columns: ExtendedGridColDef[]) {
    return columns.map((column) => {
      // Common formatting for all fields
      column.width = column.width || 200;
      column.editable = column.editable ?? true;
      column.align = column.align || 'left';
      column.headerAlign = column.headerAlign || 'left';

      switch (column.fieldType) {
        case 'date':
          column.valueGetter = (params: any) =>
            params.value ? new Date(params.value).toLocaleString() : new Date();
          break;
        case 'datetime-local':
          column.valueGetter = (params: any) =>
            params.value ? new Date(params.value).toLocaleString() : new Date();
          break;
        case 'time':
          column.valueGetter = (params: any) =>
            params.value ? new Date(params.value).toLocaleString() : new Date();
          break;

        case 'True/False':
          column.renderCell = (params) => (params.value === true || params.value === 'true' ? '✔️' : '❌');
          break;

        case 'email':
          column.renderCell = (params) => <a href={`mailto:${params.value}`}>{params.value}</a>;
          break;

        case 'phone':
          column.renderCell = (params) => <a href={`tel:${params.value}`}>{params.value}</a>;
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
    <div className={`${Styles.dyntRootWrapper} ${Styles.dyntWidthFull} ${Styles.dyntOverflowAuto} ${Styles.dyntMaxHeightFull}`}>
      <div className={`${Styles.dyntOverflowXAuto} ${Styles.dyntHeightFull}`}>
        <Box className={Styles.dyntBoxFullHeightWidth}>
        <DataGrid
          rows={rows}
          className={Styles.dyntDataGrid}
          sx={{'& .MuiDataGrid-columnHeaders': {
            fontSize: 16,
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
            backgroundColor: `rgba(${theme.palette.primary.light.split('(')[1].split(')')[0]},0.2)` // Dynamic alpha calculation
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor:`rgba(${theme.palette.primary.light.split('(')[1].split(')')[0]},0.1)`, // Dynamic alpha calculation
            cursor:'pointer'
          },
          '& .MuiCheckbox-root .MuiSvgIcon-root' : {
            width : '18px',
            height : '18px'
          },
        }}
          columns={col}
          rowHeight={35}
          disableRowSelectionOnClick
          slots={{ toolbar: EditToolbar }}
          slotProps={{
            toolbar: { tableConfig:tableConfig },
            loadingOverlay: {
              variant: 'linear-progress',
              noRowsVariant: 'linear-progress',
            },
          }}
        />
    </Box>
    </div>
  </div>
  );
}
