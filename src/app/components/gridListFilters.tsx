'use client'
import { Button, IconButton } from "@mui/material";
import CustomInputLabel from "./forms/customInputLabel";
import CustomTextField from "./forms/customTextField";
import DeleteIcon from "@mui/icons-material/Delete";
import CustomSelect from "./forms/customSelect";
import MenuItem from "@mui/material/MenuItem";
import useHttpClient from "../hooks/httpClient";
import IframeConnector from "../lib/iframeConnector";
import { GridValidRowModel } from "@mui/x-data-grid";
import { useToastContext } from "../lib/contextProviders/toastContext";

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
  
export default function GridListFilters({tableConfig,setRows,filters,setFilters,setOpen}:{tableConfig:any,setRows:(newRows: (oldRows: readonly GridValidRowModel[]) => readonly GridValidRowModel[]) => void,filters:{field:string,fieldType:string,operator:string,value:string}[],setFilters:React.Dispatch<React.SetStateAction<{field:string,fieldType:string,operator:string,value:string}[]>>,setOpen:React.Dispatch<React.SetStateAction<boolean>>}) {
    const {post} = useHttpClient()
    const {showError} = useToastContext();    
    const applyFilters = () => {
        try {
            post(filters).then((res)=>{
                // setRows(res.data)
                IframeConnector.showSuccess('Filters applied successfully')
            }).catch((err)=>{
                showError('Failed to apply filters')
            })
        } catch (error) {
            showError('Failed to apply filters')

        }
    }
    return (
        <div className='w-[100%] flex flex-col gap-2' style={{paddingLeft:'18.25px',maxHeight:'40vh',overflowY:'auto'}}>
            <div className="flex-1 overflow-y-auto">
            {filters.map((filter,index)=>{
                return (
                <div key={index} className='flex gap-2 items-end w-[100%]'>
                    {index!==0?<Button style={{padding:'0px',minWidth:'30px'}} size='small' variant='outlined' onClick={()=>{setFilters([...filters,{field:'',fieldType:'string',operator:'',value:''}])}}>and</Button>:<Button style={{padding:'0px',minWidth:'30px'}} size='small'></Button>}
                    <div className="flex-1">
                    {index===0?<CustomInputLabel>Field</CustomInputLabel>:null}
                    <CustomSelect value={filter.field} fullWidth size='small'
                        onChange={(e:any)=>{
                            const newFilters = [...filters];
                            newFilters[index].field = e.target.value as string;
                            newFilters[index].fieldType = tableConfig.columns.find((col:any)=>col.field===e.target.value)?.fieldType;
                            newFilters[index].operator = '';
                            newFilters[index].value = '';
                            setFilters(newFilters);
                        }} 
                        renderValue={(selected:any) => {
                        if (selected === '') {
                            return <em>Select Field</em>;
                        }

                        return selected;
                    }}>
                    <MenuItem value="" disabled>Select Field</MenuItem>
                        {tableConfig.columns.map((column:any)=>{
                            return <MenuItem value={column.field}>{column.field}</MenuItem>
                        })}
                    </CustomSelect>
                    </div>
                    <div className="flex-1">
                    {index===0?<CustomInputLabel>Operator</CustomInputLabel>:null}
                    <CustomSelect value={filter.operator} fullWidth size='small'
                        onChange={(e:any)=>{
                            const newFilters = [...filters];
                            newFilters[index].operator = e.target.value as string;
                            setFilters(newFilters);
                        }}       
                        renderValue={(selected:any) => {
                        if (selected.length === 0) {
                            return <em>Select Operator</em>;
                        }

                        return selected;
                    }}>
                        <MenuItem value="" disabled>Select Operator</MenuItem>
                        {filter.fieldType && operators[filter.fieldType as keyof typeof operators].map((operator:any)=>{
                            return <MenuItem value={operator.name}>{operator.label}</MenuItem>
                        })}
                    </CustomSelect>
                    </div>        
                    <div className="flex-1">
                    {index===0?<CustomInputLabel>Value</CustomInputLabel>:null}
                    <CustomTextField fullWidth value={filter.value} size='small'
                        onChange={(e)=>{
                            const newFilters = [...filters];
                            newFilters[index].value = e.target.value;
                            setFilters(newFilters);
                        }}/>
                    </div>
                    <Button size='small' variant='outlined' onClick={()=>{setFilters([...filters,{field:'',fieldType:'',operator:'',value:''}])}}>and</Button>
                    <IconButton size='small' color="primary" onClick={()=>{setFilters(filters.filter((_,i)=>i!==index));if (filters.length === 1) setOpen(false)}}><DeleteIcon/></IconButton>
                </div>
            )})}
            </div>
            <Button size='small' variant='contained' style={{alignSelf:'flex-end'}} onClick={()=>applyFilters()}>Run</Button>
        </div>
    )
}