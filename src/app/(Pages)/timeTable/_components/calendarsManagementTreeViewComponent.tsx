import * as React from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Button, useTheme } from '@mui/material';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { useTimeTableContext } from './_context';


export type TreeNode = {
  id: string;
  name: string;
  type: "Group" | "Module";
  value?: string;
  children?: TreeNode[];
};

const data:TreeNode[] = [
  {
    id: "My_Calendars",
    name: "My Calendars",
    type: "Group",
    children: [
      { id: "student-enrollment", name: "Calendar", type: "Module", value: "students" },
      { id: "student-attendance", name: "Birthday's", type: "Module", value: "students" },
    ],
  },
  {
    id: "People's Calendars",
    name: "People's Calendars",
    type: "Group",
    children: [
      { id: "teacher-schedule", name: "Alexa", type: "Module", value: "teachers" },
      { id: "teacher-attendance", name: "Siri", type: "Module", value: "teachers" },
      { id: "teacher-performance", name: "Zira", type: "Module", value: "teachers" },
    ],
  },
]

export default function BasicMenu() {
  const theme = useTheme();
  const { selectedCalendars, setSelectedCalendars, setIsModalOpen } = useTimeTableContext();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (data:'add_people_calendar' | 'add_class_calendar') => {
    setIsModalOpen(data)
    setAnchorEl(null);
  };

  return (
    <>
    <div className='overflow-y-auto px-[24px] flex flex-col'>
      <div className='h-[150px] overflow-y-auto scrollbar-hide'>
      <button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        className='flex justify-start items-center cursor-pointer space-x-2'
        style={{color:theme.palette.primary.main}} 
      >
        <p className='text-2xl'>+</p> <p>Add Calendar</p>
      </button>
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            list: {
              'aria-labelledby': 'basic-button',
            },
          }}
        >
          <MenuItem onClick={()=>handleClose('add_people_calendar')}>People's Calendar</MenuItem>
          <MenuItem onClick={()=>handleClose('add_class_calendar')}>Class Calendar</MenuItem>
        </Menu> 
    <div className='overflow-y-auto scrollbar-hide'>
        <CheckboxMultiSelection selectedCalendars={selectedCalendars} setSelectedCalendars={setSelectedCalendars}/>
    </div>
    </div>
    <button className='flex justify-start items-center cursor-pointer space-x-2' style={{color:theme.palette.primary.main}} >Add event</button>
    </div>
    </>
  );
}

const renderTreeItems = (nodes: TreeNode[],selectedCalendars:string[],setSelectedCalendars:React.Dispatch<React.SetStateAction<string[]>>) => {
  return nodes.map((node:TreeNode) => {
    const isLeaf = node.type === "Module";
    const isSelected = selectedCalendars.includes(node.name)
    const handleClick = (value:string) => {
      console.log(value)
      if (selectedCalendars.includes(value) && value !== 'Calendar') {
        const newData = selectedCalendars.filter(item => item!==value)
        setSelectedCalendars([...newData])
      } 
      else if (value !== 'Calendar') {
        setSelectedCalendars(prev => [...prev,value])
      }
    }
    return <TreeItem
              key={node.id} itemId={node.id}
               label={
                <div onClick={()=>handleClick(node.name)} style={{ display: 'flex', justifyContent: 'start',gap: 5, alignItems: 'center' }}>
                  {isSelected?<CheckCircleIcon sx={{fontSize:'16px'}}/>:<RadioButtonUncheckedIcon sx={{fontSize:'16px'}}/>}
                  <span>{node.name}</span>
                </div>
              }
            />
})};


function CheckboxMultiSelection({selectedCalendars,setSelectedCalendars}:{selectedCalendars:string[],setSelectedCalendars:React.Dispatch<React.SetStateAction<string[]>>}) {
  return (
      <SimpleTreeView>
        {data.map((node:TreeNode) => {
        const isLeaf = node.type === "Module";
        if (!isLeaf && node?.children && node.children.length > 0) {
          return (
            <TreeItem key={node.id} itemId={node.id} label={node.name}>
              {renderTreeItems(node.children,selectedCalendars,setSelectedCalendars)}
            </TreeItem>
          );
        }})}
      </SimpleTreeView>
  );
}
