"use client"
import React, { useEffect, useMemo, useRef, useState } from 'react'
import CustomBreadcrumbs from "@/app/components/breadcrumbs";
import DynamicForm from "@/app/components/dynamicForm";
import styles from "../[recordId]/_components/record.module.css";
import { Content } from './content';
import CodeField from '@/app/components/forms/codeField';
import CustomInputLabel from '@/app/components/forms/customInputLabel';
import { Button, Checkbox, FormControl, FormHelperText, MenuItem } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import CustomSelect from '@/app/components/forms/customSelect';
import CustomTextField from '@/app/components/forms/customTextField';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import SidePanelToggleButton from '@/app/components/sidePanelToggleButton';

const uiActionFormFieldsData = {
    id: "section-1",
    title: "UI Action",
    sections: [
      {
        id: "section-1",
        display: true,
        name: "general",
        caption: "General",
        captionDisplay: "General",
        rows: [
          {
            items: [
              {
                id: "field-name",
                name: "name",
                label: "Action Name (Label)",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true
              }
            ]
          },
          {
            items: [
              {
                id: "field-table",
                name: "table",
                label: "Table",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true
              },
              {
                id: "field-order",
                name: "order",
                label: "Order",
                value: "",
                display_type: "number",
                display_type_label: "Number",
                type: "integer",
                mandatory: false,
                read_only: false,
                display: true
              }
            ]
          },
          {
            items: [
              {
                id: "field-actionName",
                name: "actionName",
                label: "System Action Name",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: false,
                read_only: false,
                display: true
              },
              {
                id: "field-application",
                name: "application",
                label: "Application",
                value: "",
                display_type: "select",
                display_type_label: "Select",
                type: "string",
                mandatory: false,
                read_only: false,
                display: true,
                options: ["Global", "Scoped"]
              }
            ]
          }
        ]
      },
      {
        id: "section-2",
        name: "placementOptions",
        display: true,
        caption: "Placement Options",
        captionDisplay: "Placement Options",
        rows: [
          {
            items: [
              {
                id: "field-formButton",
                name: "formButton",
                label: "formButton",
                value: false,
                display_type: "checkbox",
                display_type_label: "Checkbox",
                type: "boolean",
                mandatory: false,
                read_only: false,
                display: true
              },
              {
                id: "field-formContextMenu",
                name: "formContextMenu",
                label: "formContextMenu",
                value: false,
                display_type: "checkbox",
                display_type_label: "Checkbox",
                type: "boolean",
                mandatory: false,
                read_only: false,
                display: true
              },
              {
                id: "field-formLink",
                name: "formLink",
                label: "formLink",
                value: false,
                display_type: "checkbox",
                display_type_label: "Checkbox",
                type: "boolean",
                mandatory: false,
                read_only: false,
                display: true
              }
            ]
          }
        ]
      },
      {
        id: "section-3",
        name: "Appearance",
        display: true,
        caption: "Appearance",
        captionDisplay: "Appearance",
        rows: [
          {
            items: [
              {
                id: "field-buttonStyle",
                name: "buttonStyle",
                label: "Button Style",
                value: "",
                display_type: "select",
                display_type_label: "Select",
                type: "string",
                options: ["contained", "outlined", "text"],
                display: true
              },
              {
                id: "field-buttonColor",
                name: "buttonColor",
                label: "Button Color",
                value: "",
                display_type: "select",
                display_type_label: "Select",
                type: "string",
                options: ["primary", "secondary", "error", "warning"],
                display: true
              }
            ]
          }
        ]
      },
      {
        id: "section-4",
        name: "BehaviorFlags",
        display: true,
        caption: "Behavior Flags",
        captionDisplay: "Behavior Flags",
        rows: [
          {
            items: [
              {
                id: "field-active",
                name: "active",
                label: "active",
                value: false,
                display_type: "checkbox",
                display_type_label: "Checkbox",
                type: "boolean",
                display: true
              },
              {
                id: "field-client",
                name: "client",
                label: "client",
                value: false,
                display_type: "checkbox",
                display_type_label: "Checkbox",
                type: "boolean",
                display: true
              }
            ]
          }
        ]
      },
      {
        id: "section-5",
        name: "Logic",
        display: true,
        caption: "Logic",
        captionDisplay: "Logic",
        rows: [
          {
            items: [
              {
                id: "field-condition",
                name: "condition",
                label: "Condition (Server)",
                value: "",
                display_type: "textarea",
                display_type_label: "Textarea",
                type: "string",
                display: true
              }
            ]
          },
          {
            items: [
              {
                id: "field-onClick",
                name: "onClick",
                label: "onClick Function (Client)",
                value: "",
                display_type: "textarea",
                display_type_label: "Textarea",
                type: "string",
                display: true
              }
            ]
          },
          {
            items: [
              {
                id: "field-script",
                name: "script",
                label: "Script (Server-side Script)",
                value: "",
                display_type: "textarea",
                display_type_label: "Textarea",
                type: "string",
                display: true
              }
            ]
          }
        ]
      }
    ]
};

function addClientScript(dummyScripts: any, eventType: any, script: any, order: any, fieldName: any = null) {
  const newScriptObj = { script, order };

  if (eventType === "onLoad" || eventType === "onSubmit") {
    if (!Array.isArray(dummyScripts[eventType])) {
      dummyScripts[eventType] = [];
    }

    dummyScripts[eventType].push(newScriptObj);

    // Sort by order
    dummyScripts[eventType].sort((a: any, b: any) => a.order - b.order);
  }

  else if (eventType === "onChange") {
    if (!fieldName) {
      throw new Error("Field name must be provided for onChange event");
    }

    if (!dummyScripts.onChange[fieldName]) {
      dummyScripts.onChange[fieldName] = [];
    }

    dummyScripts.onChange[fieldName].push(newScriptObj);

    // Sort by order
    dummyScripts.onChange[fieldName].sort((a: any, b: any) => a.order - b.order);
  }

  else {
    throw new Error("Unsupported event type");
  }

  return dummyScripts;
}


const defaultClientScripts = {
  onChange: {
    head: `
function onChange(fieldName,oldValue, newValue, isLoading) {
  if (isLoading || newValue === '') {
    return;
  }
  // User Logic Start
`.trim(),

    tail: `// User Logic End
}
return onChange(fieldName,oldValue,newValue,isLoading);`.trim(),

    defaultLogic: `
    `.trim(),
  },

  onLoad: {
    head: `
function onLoad() {
  // User Logic Start
`.trim(),

    tail: `
// User Logic End
}
return onLoad();
`.trim(),

    defaultLogic: `
  console.log("Form loaded");
`.trim(),
  },

  onSubmit: {
    head: `
function onSubmit() {
  // User Logic Start
`.trim(),

    tail: `
// User Logic End
  return true;
}
return onSubmit();
`.trim(),

defaultLogic: `
  console.log("Form is being submitted");
`.trim(),
  },
};



const ClientScriptFormSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    event: Yup.string().required("Event is required"),
    table: Yup.string().required("Table is required"),
    field: Yup.string().optional(),
    script: Yup.string().optional(),
    isActive: Yup.boolean(),
    showForm: Yup.boolean(),
    order: Yup.number().required(),
    description: Yup.string().optional(),
    output: Yup.string().optional(),
  });

const onLoadFunctionString = `function onLoad() {
  // User Logic Start
  console.log("Form loaded");
  return "Hello" 

                    // User Logic End
}
return onLoad();`;


export default function ClientScriptPage() {
    const { control, handleSubmit, setValue, formState: { errors }, watch } = useForm({
        resolver: yupResolver(ClientScriptFormSchema,),
        defaultValues:{
            name:"",
            event:"onLoad",
            table:"",
            field:"",
            script:onLoadFunctionString,
            isActive:true,
            showForm:false,
            order:0,
            description:"",
            output:"",
        },
      });
      const scripts = {
        onLoad: [{script:`function onLoad() {
      // User Logic Start
      console.log("Form loaded 1");
      cForm.setDisabled("table",true)
      cForm.setVisible("actionName",false);
      cForm.setValues("table","student");
      
      }
      return onLoad()`,order:1},
      {script:`function onLoad() {
      // User Logic Start
      console.log("Form loaded 2");
      cForm.setValues("name","prasad");
      
      }
      return onLoad()`,order:2},
      ],
      onSubmit: [{script:`function onSubmit() {
      // User Logic Start
      console.log("Form is being submitted");
      }
      return onSubmit();`,order:1},
      {script:`function onSubmit() {
      // User Logic Start
      console.log("Form is being submitted 2");
      }
      return onSubmit();`,order:2},],
      onChange: {
      name:[{script:`function onChange(fieldName,oldValue, newValue, isLoading) {
      if (isLoading || newValue === '') {
      return;
      }
      // User Logic Start
      console.log("onChange order 1");
      }
      return onChange(fieldName,oldValue,newValue,isLoading);`,order:1},
      {script:`function onChange(fieldName,oldValue, newValue, isLoading) {
      if (isLoading || newValue === '') {
      return;
      }
      // User Logic Start
      console.log("onChange order 2");
      cForm.setValues("order","0");
      }
      return onChange(fieldName,oldValue,newValue,isLoading);`,order:2},
      {script:`function onChange(fieldName,oldValue, newValue, isLoading) {
      if (isLoading || newValue === '') {
      return;
      }
      // User Logic Start
      console.log("onChange order 3");
      cForm.setValues("actionName","updated");
      }
      return onChange(fieldName,oldValue,newValue,isLoading);`,order:3},
      ],
      },
      }
    const [clientScriptsData, setClientScriptsData] = useState({...scripts});
    const [refresh, setRefresh] = useState(false);
    const formRef = useRef<HTMLButtonElement | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [formPanelWidth,setFormPanelWidth] = useState(0);
    const isNewScript = true;

    const field = watch("field");
    const script = watch("script");
    const event = watch("event");
    const showForm = watch("showForm");
    const order = watch("order")
    useEffect(()=>{
      if (containerRef.current) {
        setFormPanelWidth(containerRef?.current?.offsetWidth / 2);
      }
    },[containerRef])

    useEffect(() => {
      if (!isNewScript){
        const modifiedDummyScripts = addClientScript(scripts,event,script,order,field)
        setClientScriptsData(modifiedDummyScripts)
      }
  }, [field,event,order]);

  useEffect(()=>{
    if (isNewScript){
      if (event === "onChange" && !field) return
      const script = `${defaultClientScripts[event as keyof typeof defaultClientScripts]?.head}\n${defaultClientScripts[event as keyof typeof defaultClientScripts]?.defaultLogic}\n
      ${defaultClientScripts[event as keyof typeof defaultClientScripts]?.tail}`;
      setValue("script", script);
      const modifiedDummyScripts = addClientScript(scripts,event,script,order,field)
      setClientScriptsData(modifiedDummyScripts)
    }
  },[event,field])

    const getAllFields = (formData:any) => {
      return formData.sections.flatMap((section:any) =>
        section.rows.flatMap((row:any) =>
          row.items
        )
      );
    };
    const fields = useMemo(() => {
      return getAllFields(uiActionFormFieldsData);
    }, [uiActionFormFieldsData]);
       
  const handleRefresh = () => {
    const modifiedDummyScripts = addClientScript(scripts,event,script,order,field)
    setClientScriptsData(modifiedDummyScripts)
    setRefresh(prev => !prev)
  }

  return (
    <>
      <div
        className={styles.container}
        ref={containerRef}
      >
        <CustomBreadcrumbs classNames={styles.breadcrumbs} />
        <div className="flex">
          <div style={{width:showForm ?`${formPanelWidth}px` :"100%"}}>
            <Content
              recordName={"Client script"}
            />
          </div>
          {showForm && <div className="flex-1"  style={{borderLeft:"1px solid var(--connect-color--border)"}}>
            <p style={{padding:"0.75rem 1.5rem",fontSize:"20px",fontWeight:"600",borderBottom:"1px solid var(--connect-color--border)",lineHeight:"32px"}}>Table name</p>
          </div>}
        </div>
          <div className="flex flex-col overflow-y-auto scrollbar-hide">
              <div className="flex-1 flex overflow-y-auto relative">
                <div className="flex scrollbar-hide" style={{width:showForm ?`${formPanelWidth}px` :"100%",overflowY:"auto"}}>
                  <form onSubmit={handleSubmit((data) => console.log(data))} className="flex-1 flex flex-col gap-4 w-full p-[16px]">
                      <div className='flex justify-between gap-[16px]'>
                      <div className="flex-1 flex flex-col">
                          <CustomInputLabel htmlFor="name">Name</CustomInputLabel>
                          <FormControl fullWidth variant="outlined" error={!!errors["name"]}>
                            <Controller
                              name="name"
                              control={control}
                              render={({ field }) => (
                                <CustomTextField
                                {...field}
                                fullWidth
                                size="small"
                                variant="outlined"
                                error={!!errors["name"]}
                              />
                              )}
                            />
                            {errors["name"] && <FormHelperText>{errors["name"]?.message}</FormHelperText>}
                          </FormControl>
                      </div>
                      <div className="flex-1 flex flex-col justify-end">
                          <FormControl fullWidth variant="outlined" error={!!errors["isActive"]}>
                          <div className='flex items-start mt-[3px]'>
                            <Controller
                              name="isActive"
                              control={control}
                              render={({ field }) => (
                                    <Checkbox
                                      checked={field.value ?? false}
                                      onChange={(e) => field.onChange(e.target.checked)}
                                      onBlur={field.onBlur}
                                      ref={field.ref}
                                      id="isActive"
                                    />
                                  )}
                            />
                              <CustomInputLabel htmlFor="name" className="ml-[8px]">Active</CustomInputLabel>
                            </div>
                            {errors["isActive"] && <FormHelperText>{errors["isActive"]?.message}</FormHelperText>}
                          </FormControl>
                      </div>
                      </div>
                      <div className='flex justify-between gap-[16px]'>
                      <div className="flex-1 flex flex-col">
                          <CustomInputLabel htmlFor="event">Table</CustomInputLabel>
                          <FormControl fullWidth variant="outlined" error={!!errors["table"]}>
                            <Controller
                              name="table"
                              control={control}
                              render={({ field }) => (
                                <CustomSelect {...field} size="small">
                                  <MenuItem value={"student"}>student</MenuItem>
                                  <MenuItem value={"teacher"}>teacher</MenuItem>
                                  <MenuItem value={"exams"}>exams</MenuItem>
                                </CustomSelect>
                              )}
                            />
                            {errors["table"] && <FormHelperText>{errors["table"]?.message}</FormHelperText>}
                          </FormControl>
                      </div>
                      <div className="flex-1 flex flex-col justify-end">
                          <FormControl fullWidth variant="outlined" error={!!errors["showForm"]}>
                          <div className='flex items-start mt-[3px]'>
                            <Controller
                              name="showForm"
                              control={control}
                              render={({ field }) => (
                                    <Checkbox
                                      checked={field.value ?? false}
                                      onChange={(e) => field.onChange(e.target.checked)}
                                      onBlur={field.onBlur}
                                      ref={field.ref}
                                      id="showForm"
                                    />
                                  )}
                            />
                              <CustomInputLabel htmlFor="showForm" className="ml-[8px]">Show form</CustomInputLabel>
                            </div>
                            {errors["showForm"] && <FormHelperText>{errors["showForm"]?.message}</FormHelperText>}
                          </FormControl>
                      </div>
                      </div>
                      <div className='flex justify-between gap-[16px]'>
                        <div className="flex-1 flex flex-col">
                            <CustomInputLabel htmlFor="event">Event</CustomInputLabel>
                            <FormControl fullWidth variant="outlined" error={!!errors["event"]}>
                              <Controller
                                name="event"
                                control={control}
                                render={({ field }) => (
                                  <CustomSelect {...field} size="small">
                                    {/* Replace with dynamic options if needed */}
                                    <MenuItem value={"onLoad"}>onLoad</MenuItem>
                                    <MenuItem value={"onChange"}>onChange</MenuItem>
                                    <MenuItem value={"onSubmit"}>onSubmit</MenuItem>
                                  </CustomSelect>
                                )}
                              />
                              {errors["event"] && <FormHelperText>{errors["event"]?.message}</FormHelperText>}
                            </FormControl>
                        </div>
                        <div className="flex-1 flex flex-col">
                        {event === "onChange" && <><CustomInputLabel htmlFor="event">Field</CustomInputLabel>
                            <FormControl fullWidth variant="outlined" error={!!errors["field"]}>
                              <Controller
                                name="field"
                                control={control}
                                render={({ field }) => (
                                  <CustomSelect {...field} size="small">
                                    {fields.map((field:any) => (
                                      <MenuItem value={field.name}>{field.label}</MenuItem>
                                    ))}
                                  </CustomSelect>
                                )}
                              />
                              {errors["field"] && <FormHelperText>{errors["field"]?.message}</FormHelperText>}
                            </FormControl></>}
                        </div>
                      </div>
                      <div className='flex justify-between gap-[16px]'>
                        <div className="flex-1 flex flex-col">
                            <CustomInputLabel htmlFor="event">Order</CustomInputLabel>
                            <FormControl fullWidth variant="outlined" error={!!errors["order"]}>
                              <Controller
                                name="order"
                                control={control}
                                render={({ field }) => (
                                  <CustomTextField type='number' {...field} size="small"/>
                                )}
                              />
                              {errors["order"] && <FormHelperText>{errors["order"]?.message}</FormHelperText>}
                            </FormControl>
                        </div>
                      </div>
                      <div className='flex justify-between gap-[16px]'>
                        <div className="flex-1 flex flex-col">
                            <CustomInputLabel htmlFor="event">Description</CustomInputLabel>
                            <FormControl fullWidth variant="outlined" error={!!errors["description"]}>
                              <Controller
                                name="description"
                                control={control}
                                render={({ field }) => (
                                  <CustomTextField multiline rows={3} {...field} size="small"/>
                                )}
                              />
                              {errors["description"] && <FormHelperText>{errors["description"]?.message}</FormHelperText>}
                            </FormControl>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col min-h-[250px]">
                      <CustomInputLabel htmlFor="event">Script</CustomInputLabel>
                      <div style={{marginBottom:'10px',height:'100%'}}>
                      <Controller
                        name="script"
                        control={control}
                        render={({ field }) => (
                          <CodeField {...field} placeholder="Enter code" error={false} value={field.value} onChange={field.onChange}/>
                        )}
                      />
                      </div>
                      </div>
                  </form>
                </div>
                <SidePanelToggleButton isOpen={showForm || false} onResize={(width) => setFormPanelWidth(width)} handleClick={() => {}} toggleButtonStyles={{left:showForm? `${formPanelWidth}px`:'0px',top:'50%',transform:'translateX(-50%)'}} indicatorBarStyles={{left:'0px'}} minWidth={200} maxWidth={1000}/>
                  {showForm===true && <div className="flex-1 flex flex-col overflow-y-auto scrollbar-hide" style={{borderLeft:"1px solid #ccc"}}>
                    <div className="flex-1 overflow-y-auto scrollbar-hide">
                      <DynamicForm
                      formData={uiActionFormFieldsData} scripts={clientScriptsData} refreshKey={refresh} submitButtonRef={formRef}/>
                    </div>
                    <div className='flex w-[100%] bottom-0 bg-white px-[24px] py-[8px]'>
                      <div className="flex gap-[8px]" style={{marginLeft:"auto"}}> 
                        <Button style={{minWidth:"50px"}} variant='outlined' className='connect-btn-sm' onClick={handleRefresh}>Refresh</Button>
                        <Button style={{minWidth:"50px"}} variant='contained' className='connect-btn-sm' onClick={()=>formRef.current?.click()}>Test</Button>
                      </div>
                    </div>
                    <div className="flex flex-col p-[16px]">
                          <CustomInputLabel htmlFor="name">Output</CustomInputLabel>
                          <FormControl fullWidth variant="outlined" error={!!errors["output"]}>
                            <Controller
                              name="output"
                              control={control}
                              render={({ field }) => (
                                <CustomTextField
                                {...field}
                                fullWidth
                                multiline
                                rows={8}
                                size="small"
                                variant="outlined"
                                error={!!errors["output"]}
                              />
                              )}
                            />
                            {errors["output"] && <FormHelperText>{errors["output"]?.message}</FormHelperText>}
                          </FormControl>
                      </div>
                  </div>}
              </div>
          </div>
      </div>
    </>
  )
}