import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import {
  GridRowsProp,
  DataGrid,
  GridColDef,
  GridToolbarContainer,
  GridSlotProps,
  GridRowSelectionModel,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { alpha, IconButton, MenuItem, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useTheme } from '@mui/material/styles';
import ResponsiveList from './ui/responsiveList';
import CustomTextField from './forms/customTextField';
import CustomInputLabel from './forms/customInputLabel';
import CustomSelect from './forms/customSelect';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import CustomTabsComponent from './customTabsComponent';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { ExportMenu } from './listTable/exportButton';
import styles from '../styles/customTable.module.css';
import CustomDateField from './forms/customDateField';
import { ListFilterIcon } from '../svg_icons/icons';
import { formatDate } from '../utils/dateUtils';
import { GridColType } from '@mui/x-data-grid';

type SortOrder = 'asc' | 'desc';

type ExtendedGridColDef = GridColDef & {
  type: GridColType
};

const filterFieldStyles = {
  maxHeight:'24px',
  fontSize:'0.8rem'
}

const stringOperators = [
  { name: 'contains', label: 'Contains' },
  { name: 'equals', label: 'Equals' },
  { name: 'startsWith', label: 'Starts with' },
  { name: 'endsWith', label: 'Ends with' },
  { name: 'notContains', label: 'Does not contain' },
  { name: 'notEquals', label: 'Not equals' },
  { name: 'isEmpty', label: 'Is empty' },
  { name: 'isNotEmpty', label: 'Is not empty' },
];

const numberOperators = [
  { name: '=', label: 'Equals' },
  { name: '!=', label: 'Not equals' },
  { name: '>', label: 'Greater than' },
  { name: '>=', label: 'Greater than or equal' },
  { name: '<', label: 'Less than' },
  { name: '<=', label: 'Less than or equal' },
  { name: 'isEmpty', label: 'Is empty' },
  { name: 'isNotEmpty', label: 'Is not empty' },
];

const dateOperators = [
  { name: '=', label: 'Equals' },
  { name: '!=', label: 'Not equals' },
  { name: '>', label: 'After' },
  { name: '>=', label: 'On or after' },
  { name: '<', label: 'Before' },
  { name: '<=', label: 'On or before' },
  { name: 'isEmpty', label: 'Is empty' },
  { name: 'isNotEmpty', label: 'Is not empty' },
];

const booleanOperators = [
  { name: 'is', label: 'Is' },
  { name: 'not', label: 'Is not' },
  { name: 'isEmpty', label: 'Is empty' },
  { name: 'isNotEmpty', label: 'Is not empty' },
];

const operators:Record<string, any> = {
  string:stringOperators,
  number:numberOperators,
  date:dateOperators,
  boolean:booleanOperators
}

const ConditionsFilter = ({tableConfig,filters,setFilters,setIsFiltersOpen}:{tableConfig:any,filters:{field:string,type:string,operator:string,value:string}[],setFilters:any,setIsFiltersOpen:any}) => {
  return (
    <div className={styles.filtersContainer}>
  <div className={styles.filterListWrapper}>
    {filters.length === 0 && (
      <p className={styles.addConditionButtonWrapper}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => setFilters([{ field: '', type: '', operator: '', value: '' }])}
        >
          + Add condition
        </Button>
      </p>
    )}

    {filters.map((filter, index) => (
      <div key={index} className={styles.filterRow}>
        <div className={styles.filterColumn}>
          <CustomInputLabel>Field</CustomInputLabel>
          <CustomSelect
            value={filter.field}
            className="connect-selectField-sm"
            fullWidth
            onChange={(e: any) => {
              const newFilters = [...filters];
              newFilters[index].field = e.target.value as string;
              newFilters[index].type = tableConfig.columns.find(
                (col: any) => col.field === e.target.value
              )?.type as string;
              newFilters[index].operator = '';
              newFilters[index].value = '';
              setFilters(newFilters);
            }}
            renderValue={(selected: any) =>
              selected === '' ? <em>Select Field</em> : selected
            }
          >
            <MenuItem className="connect-selectField-sm" value="" disabled>
              Select Field
            </MenuItem>
            {tableConfig.columns.map((column: any) => (
              <MenuItem
                key={column.field}
                className="connect-selectField-sm"
                value={column.field}
              >
                {column.field}
              </MenuItem>
            ))}
          </CustomSelect>
        </div>

        <div className={styles.filterColumn}>
          <CustomInputLabel>Operator</CustomInputLabel>
          <CustomSelect
            value={filter.operator}
            className="connect-selectField-sm"
            fullWidth
            size="small"
            onChange={(e: any) => {
              const newFilters = [...filters];
              newFilters[index].operator = e.target.value as string;
              setFilters(newFilters);
            }}
            renderValue={(selected: any) =>
              selected.length === 0 ? <em>Select Operator</em> : selected
            }
          >
            <MenuItem className="connect-selectField-sm" value="" disabled>
              Select Operator
              {filter.type}
            </MenuItem>
            {filter.type &&
              operators[filter.type as keyof typeof operators].map((operator: any) => (
                <MenuItem
                  key={operator.name}
                  className="connect-selectField-sm"
                  value={operator.name}
                >
                  {operator.label}
                </MenuItem>
              ))}
          </CustomSelect>
        </div>

        {filter.operator && (
          <div className={styles.filterColumn}>
            <FilterValueInput
              index={index}
              type={filter.type}
              setFilters={setFilters}
              filters={filters}
            />
          </div>
        )}

        <Button
          size="small"
          variant="outlined"
          className="connect-btn-sm"
          onClick={() =>
            setFilters([...filters, { field: '', type: '', operator: '', value: '' }])
          }
        >
          and
        </Button>

        <IconButton
          size="small"
          className={styles.deleteButton}
          color="primary"
          onClick={() => setFilters(filters.filter((_, i) => i !== index))}
        >
          <DeleteOutlinedIcon fontSize="small" color="disabled" />
        </IconButton>
      </div>
    ))}
  </div>

  <div className={styles.filterActions}>
    <Button
      size="small"
      variant="outlined"
      className="connect-btn-sm"
      onClick={() => setIsFiltersOpen(false)}
    >
      Cancel
    </Button>
    <Button
      size="small"
      variant="contained"
      className="connect-btn-sm"
      onClick={() => {}}
      disabled={filters.length === 0}
    >
      Run
    </Button>
  </div>
</div>

  )
}

const SortByFilter = ({tableConfig,filters,setFilters,setIsFiltersOpen}:{tableConfig:any,filters:{field:string,type:string,operator:string,value:string}[],setFilters:any,setIsFiltersOpen:any}) => {

  const getSelectedIcon = (value:SortOrder) => {
    return value === 'asc' ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />;
  };
  return (
    <div className={styles.sortFiltersContainer}>
  {filters.length > 0 && (
    <div className={styles.sortListWrapper}>
      {filters.map((filter, index) => (
        <div key={index} className={styles.sortRow}>
          <CustomInputLabel>Field</CustomInputLabel>
          <div className={styles.sortRowInner}>
            <CustomSelect
              value={filter.field}
              fullWidth
              size="small"
              className="connect-selectField-sm"
              onChange={(e:any) => {
                const newFilters = [...filters];
                newFilters[index].field = e.target.value as string;
                newFilters[index].type = tableConfig.columns.find(
                  (col: any) => col.field === e.target.value
                )?.type as string;
                newFilters[index].operator = '';
                newFilters[index].value = '';
                setFilters(newFilters);
              }}
              renderValue={(selected: any) =>
                selected === '' ? <em>Select Field</em> : selected
              }
            >
              <MenuItem className="connect-selectField-sm" value="" disabled>
                Select Field
              </MenuItem>
              {tableConfig.columns.map((column: any) => (
                <MenuItem
                  key={column.field}
                  className="connect-selectField-sm"
                  value={column.field}
                >
                  {column.field}
                </MenuItem>
              ))}
            </CustomSelect>

            <CustomSelect
              value={filter.value}
              className="connect-selectField-sm"
              onChange={(e:any) => {
                const newFilters = [...filters];
                newFilters[index].value = e.target.value as string;
                setFilters(newFilters);
              }}
              displayEmpty
              renderValue={() => getSelectedIcon(filter.value as SortOrder)}
              variant="outlined"
              size="small"
            >
              <MenuItem className="connect-selectField-sm" value="asc">
                <ArrowUpwardIcon fontSize="small" sx={{ mr: 1 }} />
                Increasing
              </MenuItem>
              <MenuItem className="connect-selectField-sm" value="desc">
                <ArrowDownwardIcon fontSize="small" sx={{ mr: 1 }} />
                Decreasing
              </MenuItem>
            </CustomSelect>

            <IconButton
              size="small"
              className={styles.smallIconButton}
              color="primary"
              onClick={() =>
                setFilters(filters.filter((_, i) => i !== index))
              }
            >
              <DeleteOutlinedIcon fontSize="small" color="disabled" />
            </IconButton>
          </div>
        </div>
      ))}
    </div>
  )}

  <p className={styles.addSortButtonWrapper}>
    <Button
      variant="outlined"
      fullWidth
      onClick={() =>
        setFilters([
          ...filters,
          { field: '', type: '', operator: '', value: '' },
        ])
      }
    >
      + Add Sort
    </Button>
  </p>

  <div className={styles.sortFooter}>
    <Button
      size="small"
      className="connect-btn-sm"
      variant="outlined"
      onClick={() => setIsFiltersOpen(false)}
    >
      Cancel
    </Button>
    <Button
      size="small"
      className="connect-btn-sm"
      variant="contained"
      onClick={() => {}}
      disabled={filters.length === 0}
    >
      Run
    </Button>
  </div>
</div>

  )
}


type TableConfig = {
  tableName: string;
  tableId: string;
  description: string;
  lastUpdated: string;
  permissions: string;
  columns:GridColDef[];
};

declare module '@mui/x-data-grid' {
  interface ToolbarPropsOverrides {
    isFiltersOpen:boolean;
    setIsFiltersOpen:React.Dispatch<React.SetStateAction<boolean>>;
    setRows: (newRows: (oldRows: readonly GridValidRowModel[]) => readonly GridValidRowModel[]) => void,
    setFilters: React.Dispatch<React.SetStateAction<{field:string,fieldType:string,operator:string,value:string}[]>>
    filters: {field:string,fieldType:string,operator:string,value:string}[],
  }
}

function EditToolbar(props: GridSlotProps['toolbar']) {
  const { tableConfig,isFiltersOpen,setIsFiltersOpen } = props;
  const theme = useTheme();
  const [filters,setFilters] = React.useState<{field:string,type:string,operator:string,value:string}[]>([{field:'',type:'',operator:'',value:''}]);
  const router = useRouter();
  const handleClick = () => {
    router.push('/List/addRecord')
  };

  const filterTabs = [
    {
      name: "details",
      label: "Details",
      component: <ConditionsFilter tableConfig={tableConfig} filters={filters} setFilters={setFilters} setIsFiltersOpen={setIsFiltersOpen}/>,
    },
    {
      name: "sortBy",
      label: "Sort by",
      component: <SortByFilter tableConfig={tableConfig} filters={filters} setFilters={setFilters} setIsFiltersOpen={setIsFiltersOpen}/>,
    },
  ]


  return (
    <GridToolbarContainer>
    <div className={styles.container}>
      <div>
        <div className={styles.titleContainer}>
          <p>{tableConfig.tableName}</p>
          <span className={styles.tag}>34</span>
        </div>
        <p className={styles.lastUpdated}>Last Updated : {formatDate(tableConfig.lastUpdated)}</p>
      </div>

      {/* Custom class applied here */}
      <div className={styles.stackContainer}>
        <IconButton
          aria-haspopup="true"
          size="small"
          className={styles.filterButton}
          style={{ color: theme.palette.primary.main }}
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
        >
          <ListFilterIcon variant="outlined"/>
        </IconButton>

        <ExportMenu />

        {tableConfig.permissions === 'admin' && (
          <Button color="primary" variant="contained" size="small" onClick={handleClick}>
            Add
          </Button>
        )}
      </div>
    </div>

    {isFiltersOpen && (
      <div className={styles.filterContainer}>
        <div className={styles.filterBox}>
          <CustomTabsComponent customTabs={filterTabs} />
        </div>
      </div>
    )}
  </GridToolbarContainer>
  );
}

export default function CustomTable({tableConfig,tableData}:{tableConfig:TableConfig,tableData:GridRowsProp}) {
  const router = useRouter();
  const theme = useTheme();
  const [isFiltersOpen,setIsFiltersOpen] = React.useState(false);
  const [filters,setFilters] = React.useState({});
  const [rows, setRows] = React.useState(tableData);
  const [selectedRows, setSelectedRows] = React.useState<GridRowSelectionModel>([]);
  
  const handleSelectionChange = (selection:GridRowSelectionModel) => {
    setSelectedRows(selection);
    const selectedRows = rows.filter((row) => selection.includes(row.id));
    console.log(selection)
  };
  
  function parseTableConfig(columns:GridColDef[]) {
    let newColumns = []
    newColumns = columns.map((column) => {
      // Set all columns' alignments to left
      column.align = 'left';
      column.headerAlign = 'left';
      column.cellClassName = (column.cellClassName ? column.cellClassName + ' ' : '') + 'mui-datagrid-cell-left';
      if (column.type === 'date') {
        column.valueGetter = (value:string) => {
          return value ? new Date(value).toISOString() : new Date().toISOString();
        };        
        column.valueFormatter = (value:any) => formatDate(value);
      };
      if (column.type === 'boolean') {
        column.renderCell = (params:any) => (params.value ? 'True' : 'False');
      }
      return {...column, renderHeader: (params:any) => (
          <strong>
            <p>{column.headerName}</p>
          </strong>
        ),}
      }
    );
    return newColumns
  }

  const col = parseTableConfig(tableConfig.columns)
  
  return (
    <div className={styles.outerWrapper}>
      <div className={styles.innerWrapper}>
        <Box className={styles.dataGridBox}>
      <DataGrid
        rows={rows}
        style={{border:'0px'}}
        checkboxSelection
        className={`taGrid ${styles.customDataGrid}`}
        sx={{'& .MuiDataGrid-columnHeaders': {
          fontSize: 16,
        },
        "& .MuiDataGrid-main": {
          padding:'0px 16px 16px 16px',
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
        initialState={{
          pagination: {
            paginationModel: { pageSize: 2, page: 0 },
          },
        }}
        columns={col}
        rowHeight={35}
        columnHeaderHeight={40}
        rowCount={5}
        disableRowSelectionOnClick
        onRowClick={()=>router.push(`/List/${tableConfig.tableName}`)}
        slots={{ toolbar: EditToolbar }}
        slotProps={{
          toolbar: { tableConfig:tableConfig,isFiltersOpen,setIsFiltersOpen },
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


const FilterValueInput = (props:any) => {
  const {index,type,setFilters,filters} = props;
  return (
    <>
    <CustomInputLabel>
      {type === 'string' ? 'Value' : type === 'number' ? 'Number' : type === 'date' ? 'Date' : type === 'boolean' ? 'True/False' : ''}
    </CustomInputLabel>
    {type === 'string' ? <CustomTextField fullWidth value={filters[index].value} size='small'
          className="connect-inputField-sm"
          onChange={(e)=>{
              const newFilters = [...filters];
              newFilters[index].value = e.target.value;
              setFilters(newFilters);
      }}/>
    :type === 'number' ? <CustomTextField type='number' fullWidth value={filters[index].value} size='small'
          className="connect-inputField-sm"
          onChange={(e)=>{
              const newFilters = [...filters];
              newFilters[index].value = e.target.value;
              setFilters(newFilters);
      }}/>
    :type === 'date' ? <CustomDateField
          sx={{
            '& .MuiPickersInputBase-root': filterFieldStyles,
            "& .MuiSvgIcon-root": {
              fontSize:'16px'
            },
            "& .MuiPickersSectionList-root":{fontSize:'0.8rem'},
            "& .MuiButtonBase-root":{width:'20px',height:'20px'}
          }}
          value={filters[index].value ? new Date(filters[index].value) : null}
          onChange={(value:Date)=>{
              const newFilters = [...filters];
              newFilters[index].value = value;
              setFilters(newFilters);
      }}/>
    :type === 'boolean' ? <CustomSelect fullWidth value={filters[index].value} size='small'
          className="connect-selectField-sm"
          onChange={(e:any)=>{
              const newFilters = [...filters];
              newFilters[index].value = e.target.value;
              setFilters(newFilters);
      }}>
    <MenuItem className={styles.filterFieldText} value="True">True</MenuItem>
    <MenuItem className={styles.filterFieldText} value="False">False</MenuItem>
  </CustomSelect>
    :<></>
    }
    </>
  )
}
