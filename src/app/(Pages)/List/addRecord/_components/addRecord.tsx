// "use client"
// import AttachFileIcon from '@mui/icons-material/AttachFile';
// import React, { useState } from 'react'
// import { Button, Stack } from "@mui/material";
// import CustomTabsComponent from "@/app/components/customTabsComponent";
// import { TextField, Checkbox, FormControlLabel, Select, MenuItem, FormControl } from "@mui/material";
// import FileUploadIcon from '@mui/icons-material/FileUpload';
// import CustomBreadcrumbs from "../../../../components/breadcrumbs";


// const customTabs = [
//   {
//     name: "details",
//     label: "Details",
//     component: <Details/>,
//   },
// ];


// export default function AddRecordPage() {
//   return (
//     <div className="h-[100%] flex flex-col overflow-auto scrollbar-hide">
//       <CustomBreadcrumbs classNames="shadow sticky"/>
//       <Content/>
//       <div className="flex-1 flex flex-col overflow-auto scrollbar-hide">
//         <CustomTabsComponent customTabs={customTabs} />
//       </div>
//     </div>
//   )
// }

// const Content = () => {
//     return (
//         <div className="p-2 max-h-[100px] rounded-none border-0 flex justify-between items-center shadow-none">
//         <div className="flex flex-col w-full px-2 py-3">
//           {/* Left Side Information */}
//           <div>
//             <div className="flex justify-between">
//               <h2 className="text-4xl font-semibold">Create New Stockroom Type</h2>
//               <div className="flex gap-2 ml-auto items-stretch">
//                 <Button variant="outlined" className="text-cyan-600">Save</Button>
//                 <Button variant="contained" className="text-cyan-600">Delete</Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   function AppRightSidebar() {
//     const [active,setActive] = useState('');
//     const toggleActive = () => {
//         if (active === ""){
//             setActive('attachements')
//         }
//         else {
//             setActive('')
//         }
//     }
//     return (
//         <div style={{backgroundColor:'#9fd4e3'}} className={`sticky h-[100%] flex flex-col ${active === 'attachements' && "w-80"} top-0 right-0`}>
//             <div className="flex-1 flex justify-between">
//             <div style={{backgroundColor:'#B9DBE4',height:'100%'}} className={`flex-1 p-5 ${active === 'attachements'?"block":"hidden"}`}>
//                 <h1 className="text-xl">Attachements</h1>
//                 <Stack className="mt-auto h-[100%]" spacing={2} alignItems={'center'} justifyContent={'center'} direction={'column'}>
//                     <p>No attachements found</p>
//                     <Button size="small" variant="contained" startIcon={<FileUploadIcon/>}>Select a file</Button>
//                 </Stack>
//             </div>
//             <div className="space-y-5 pt-5">
//                 <div onClick={toggleActive} className="border-l-4 px-1 border-green-600">
//                   <div className="bg-white p-1 rounded-full">
//                     <AttachFileIcon />
//                   </div>
//                 </div>
//             </div>
//             </div>
//         </div>
//     )
//   }

// function Details() {

//   return (
//       <div className="flex-1 flex overflow-auto h-[100%]">
//         <div className="flex-1 border-r border-slate-200 h-[100%] overflow-auto scrollbar-hide">
//             <div className="flex-1"><StockroomForm/></div>
//         </div> 
//         <div className="overflow-scroll scrollbar-hide max-h-[100%]">
//           <AppRightSidebar/>
//         </div>
//     </div>
//   )
// }

// function StockroomForm() {
//     const [shipmentRequired, setShipmentRequired] = useState(true);
//     const [externalStockroom, setExternalStockroom] = useState(false);
//     const [domain, setDomain] = useState("global");
  
//     return (
//       <div className="p-6 w-[100%] bg-white">
//         <h2 className="text-2xl font-semibold mb-4">Stockroom Type</h2>
  
//         <div className="flex flex-col space-y-3">
//         <div className="grid grid-cols-2 gap-4">
//             <div>
//                 <label htmlFor="name" className="mb-1">Name</label>
//                 <TextField fullWidth id='name' variant="outlined" size="small" />
//             </div>
//             <div>
//             <label htmlFor="priority" className="mb-1">Priority</label>
//             <TextField fullWidth id='priority' variant="outlined" size="small"/>
//             </div>
//         </div>
//         <label htmlFor="description" className="mb-1">Description</label>
//         <TextField id='description' fullWidth variant="outlined" className="mt-4" size="small"/>

//           <FormControl fullWidth>
//           <label htmlFor="domain" className="mb-1">Domain</label>
//             <Select id='domain' value={domain} onChange={(e) => setDomain(e.target.value)} size="small">
//               <MenuItem value="global">Global</MenuItem>
//               <MenuItem value="local">Local</MenuItem>
//             </Select>
//           </FormControl>
//         <FormControlLabel
//           className="align-bottom"
//           control={<Checkbox checked={externalStockroom} onChange={(e) => setExternalStockroom(e.target.checked)} />}
//           label="External stockroom"
//         />
  
//         <TextField fullWidth label="Value" variant="outlined" className="mt-4" size="small" />
  
//         <FormControlLabel
//           control={<Checkbox checked={shipmentRequired} onChange={(e) => setShipmentRequired(e.target.checked)} />}
//           label="Shipment required"
//           className="mt-2"
//         />
//         </div>
//       </div>
//     );
//   }

"use client"
import React, { useState } from 'react'
import { Button, Stack } from "@mui/material";
import CustomTabsComponent from "@/app/components/customTabsComponent";
import { TextField, Checkbox, FormControlLabel, Select, MenuItem, FormControl } from "@mui/material";
import FileUploadIcon from '@mui/icons-material/FileUpload';
import AttachFileIcon from '@mui/icons-material/AttachFile'; // Import AttachFileIcon
import CustomBreadcrumbs from "../../../../components/breadcrumbs"; // Adjust path if necessary
import Styles from './addRecordPage.module.css'; // Import the new CSS module


const customTabs = [
  {
    name: "details",
    label: "Details",
    component: <Details />,
  },
];


export default function AddRecordPage() {
  return (
    <div className={Styles.addRecordPageContainer}>
      <CustomBreadcrumbs classNames={Styles.addRecordPageBreadcrumbs} />
      <Content />
      <div className={Styles.addRecordPageTabsContent}>
        <CustomTabsComponent customTabs={customTabs} />
      </div>
    </div>
  )
}

const Content = () => {
  return (
    <div className={Styles.contentHeader}>
      <div className={Styles.contentHeaderInner}>
        {/* Left Side Information */}
        <div>
          <div className={Styles.contentHeaderTitleActions}>
            <h2 className={Styles.contentHeaderTitle}>Create New Stockroom Type</h2>
            <div className={Styles.contentHeaderActions}>
              <Button variant="outlined" className={Styles.saveButton}>Save</Button>
              <Button variant="contained" className={Styles.deleteButton}>Delete</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AppRightSidebar() {
  const [active, setActive] = useState('');
  const toggleActive = () => {
    if (active === "") {
      setActive('attachements')
    }
    else {
      setActive('')
    }
  }
  return (
    <div className={`${Styles.appRightSidebar} ${active === 'attachements' && Styles.appRightSidebarExpanded}`}>
      <div className={Styles.appRightSidebarContentWrapper}>
        <div className={`${Styles.appRightSidebarAttachments} ${active === 'attachements' ? Styles.appRightSidebarAttachmentsVisible : Styles.appRightSidebarAttachmentsHidden}`}>
          <h1 className={Styles.appRightSidebarTitle}>Attachements</h1>
          <Stack className={Styles.appRightSidebarStack} spacing={2} alignItems={'center'} justifyContent={'center'} direction={'column'}>
            <p>No attachements found</p>
            <Button size="small" variant="contained" startIcon={<FileUploadIcon />}>Select a file</Button>
          </Stack>
        </div>
        <div className={Styles.appRightSidebarToggleButtonContainer}>
          <div onClick={toggleActive} className={Styles.appRightSidebarToggleButton}>
            <div className={Styles.appRightSidebarToggleButtonIconWrapper}>
              <AttachFileIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Details() {
  return (
    <div className={Styles.detailsContainer}>
      <div className={Styles.detailsFormSection}>
        <StockroomForm />
      </div>
      <div className={Styles.detailsSidebarSection}>
        <AppRightSidebar />
      </div>
    </div>
  )
}

function StockroomForm() {
  const [shipmentRequired, setShipmentRequired] = useState(true);
  const [externalStockroom, setExternalStockroom] = useState(false);
  const [domain, setDomain] = useState("global");

  return (
    <div className={Styles.stockroomForm}>
      <h2 className={Styles.stockroomFormTitle}>Stockroom Type</h2>

      <div className={Styles.stockroomFormFields}>
        <div className={Styles.stockroomFormGrid}>
          <div>
            <label htmlFor="name" className={Styles.stockroomFormLabel}>Name</label>
            <TextField fullWidth id='name' variant="outlined" size="small" />
          </div>
          <div>
            <label htmlFor="priority" className={Styles.stockroomFormLabel}>Priority</label>
            <TextField fullWidth id='priority' variant="outlined" size="small" />
          </div>
        </div>
        <label htmlFor="description" className={Styles.stockroomFormLabel}>Description</label>
        <TextField id='description' fullWidth variant="outlined" className={Styles.descriptionField} size="small" />

        <FormControl fullWidth>
          <label htmlFor="domain" className={Styles.stockroomFormLabel}>Domain</label>
          <Select id='domain' value={domain} onChange={(e) => setDomain(e.target.value)} size="small">
            <MenuItem value="global">Global</MenuItem>
            <MenuItem value="local">Local</MenuItem>
          </Select>
        </FormControl>
        <FormControlLabel
          className={Styles.formControlLabelAlignBottom}
          control={<Checkbox checked={externalStockroom} onChange={(e) => setExternalStockroom(e.target.checked)} />}
          label="External stockroom"
        />

        <TextField fullWidth label="Value" variant="outlined" className={Styles.valueField} size="small" />

        <FormControlLabel
          control={<Checkbox checked={shipmentRequired} onChange={(e) => setShipmentRequired(e.target.checked)} />}
          label="Shipment required"
          className={Styles.formControlLabelMt2}
        />
      </div>
    </div>
  );
}