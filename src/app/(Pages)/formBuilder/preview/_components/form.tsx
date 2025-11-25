'use client'
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import ConnectForm from "../_utils/ConnectFormValidation";
import DynamicForm from "@/app/components/dynamicForm";

const data = {
sections:[
  {
    id: "section-1",
    caption: "User Information",
    captionDisplay: "User Info",
    rows: [
      {
        items: [
          {
            active: true,
            dictSysId: "abc123",
            display: true,
            displayValue: "John Doe",
            display_type: "text",
            display_type_label: "Text",
            id: "field-12",
            existing: true,
            label: "Full Name",
            mandatory: true,
            max_length: 100,
            name: "full_name",
            prefix: "",
            read_only: false,
            tableLabel: "User",
            tableName: "user",
            type: "string",
            user_dynamic_default: false,
            value: "John Doe",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          },
          {
            active: true,
            dictSysId: "def456",
            display: true,
            displayValue: "john.doe@example.com",
            display_type: "email",
            display_type_label: "Email",
            id: "field-13",
            existing: true,
            label: "Email",
            mandatory: true,
            max_length: 100,
            name: "email",
            prefix: "",
            read_only: false,
            tableLabel: "User",
            tableName: "user",
            type: "string",
            user_dynamic_default: false,
            value: "john.doe@example.com",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          }
        ]
      },
      {
        items: [
          {
            active: true,
            dictSysId: "abc124",
            display: true,
            displayValue: "1990-01-01",
            display_type: "date",
            display_type_label: "Date",
            id: "field-14",
            existing: true,
            label: "Date of Birth",
            mandatory: false,
            max_length: 0,
            name: "dob",
            prefix: "",
            read_only: false,
            tableLabel: "User",
            tableName: "user",
            type: "date",
            user_dynamic_default: false,
            value: "1990-01-01",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          },
          {
            active: true,
            dictSysId: "abc123",
            display: true,
            displayValue: "0",
            display_type: "text",
            display_type_label: "Text",
            id: "field-16",
            existing: true,
            label: "Age",
            mandatory: true,
            max_length: 100,
            name: "age",
            prefix: "",
            read_only: false,
            tableLabel: "User",
            tableName: "user",
            type: "string",
            user_dynamic_default: false,
            value: "0",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          },
        ]
      }
    ]
  },
  {
    id: "section-2",
    caption: "Account Settings",
    captionDisplay: "Settings",
    rows: [
      {
        items: [
          {
            active: true,
            dictSysId: "ghi789",
            display: true,
            displayValue: "Enabled",
            display_type: "boolean",
            display_type_label: "Checkbox",
            id: "field-11",
            existing: true,
            label: "Account Active",
            mandatory: false,
            max_length: 0,
            name: "account_active",
            prefix: "",
            read_only: false,
            tableLabel: "Account",
            tableName: "account",
            type: "boolean",
            user_dynamic_default: false,
            value: "true",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          },
          {
            active: true,
            dictSysId: "ghi790",
            display: true,
            displayValue: "Premium",
            display_type: "choice",
            display_type_label: "Select",
            id: "field-15",
            existing: true,
            label: "Account Type",
            mandatory: true,
            max_length: 0,
            name: "account_type",
            prefix: "",
            read_only: false,
            tableLabel: "Account",
            tableName: "account",
            type: "string",
            user_dynamic_default: false,
            value: "premium",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          }
        ]
      }
    ]
  },
  {
    id: "section-3",
    caption: "Preferences",
    captionDisplay: "User Preferences",
    rows: [
      {
        items: [
          {
            active: true,
            dictSysId: "jkl123",
            display: true,
            displayValue: "Dark",
            display_type: "choice",
            display_type_label: "Select",
            id: "field-16",
            existing: true,
            label: "Theme",
            mandatory: false,
            max_length: 0,
            name: "theme",
            prefix: "",
            read_only: false,
            tableLabel: "Preferences",
            tableName: "prefs",
            type: "string",
            user_dynamic_default: false,
            value: "dark",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          },
          {
            active: true,
            dictSysId: "jkl124",
            display: true,
            displayValue: "Yes",
            display_type: "boolean",
            display_type_label: "Checkbox",
            id: "field-17",
            existing: true,
            label: "Enable Notifications",
            mandatory: false,
            max_length: 0,
            name: "notifications_enabled",
            prefix: "",
            read_only: false,
            tableLabel: "Preferences",
            tableName: "prefs",
            type: "boolean",
            user_dynamic_default: false,
            value: "true",
            sysUpdatedDisplayValue: "2025-06-01 10:00 AM"
          }
        ]
      }
    ]
  }
]
}

const InputField = ({ field, context, register, formHandlerRef }:{ field:any, context:any, register:any, formHandlerRef:any }) => {
  const { onChange, ...rest } = register(field.name);
  switch (field.display_type) {
    case "text":
    case "email":
      return (
      <input
        type={field.display_type}
        required={field.mandatory}
        {...rest}
        defaultValue={field.value}
        disabled={field.read_only}
        onChange={(e)=>{onChange(e);formHandlerRef.current.onChange?.[field.name].call(context,field.name,e.target.value)}}
        style={{
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '14px',
        }}
      />
      );
    case "date":
      return <input {...register(field.name)} type="date" onChange={(e)=>{onChange(e);formHandlerRef.current.onChange?.[field.name].call(context,field.name,e.target.value)}} defaultValue={field.value} />;
    case "choice":
      return (
        <select {...register(field.name)} defaultValue={field.value}>
          <option value="">-- Select --</option>
          <option value={field.value}>{field.displayValue}</option>
        </select>
      );
    case "boolean":
      return <input type="checkbox" {...register(field.name)} defaultChecked={field.value === "true"} />;
    default:
      return null;
  }
};

const MyForm = ({config}:{config:any}) => {
  const formHandlerRef = useRef<any>(null);
  const formRef = useRef<any>(null);
  const [sections,setSections] = useState(data);
  const [loading,setLoading] = useState(true);
  const [fieldHelperText,setFieldHelperText] = useState<any>({})

  const methods = useForm();

  const {
    handleSubmit,
    register,
    setValue,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
  } = methods;

  useEffect(() => {
    formRef.current = new ConnectForm(
      sections,
      setSections,
      getValues,
      setValue,
      setError,
      fieldHelperText,
      clearErrors,
      setFieldHelperText,
      errors
    );
  }, [sections, setSections, getValues, setValue, setError, clearErrors, setFieldHelperText,errors]);

  useEffect(() => {
    if (typeof setValue === 'function' && config) {
      formHandlerRef.current = config
      setLoading(false)
    }
  }, [setValue,config]);

  const onSubmit = (data:any) => {
    // formHandlerRef.current.onSubmit(data)
    console.log('form submitted')
  };

  if (loading) return

  return (
    <DynamicForm formData={data}/>
    // <FormProvider {...methods}>
    //   <form onSubmit={handleSubmit(onSubmit)}>
    //     {sections.map((section:any) => (
    //       <fieldset key={section.id} style={{ marginBottom: 20 }}>
    //         <legend>{section.captionDisplay}</legend>
    //         {section.rows.map((row:any, rowIndex:number) => (
    //           <div key={rowIndex} style={{ display: "flex", gap: "1rem", marginBottom: 10 }}>
    //             {row.items.map((field:any) => (
    //               field.display && (
    //                 <div key={field.id} style={{ flex: 1 }}>
    //                   <label>
    //                     {field.label}
    //                     {field.mandatory && " *"}
    //                     <br />
    //                     <InputField field={field} context={context} formHandlerRef={formHandlerRef} register={register} />
    //                   </label>
    //                   {errors[field.name] && (
    //                     <p style={{ color: "red" }}>{`${errors[field.name]?.message}`}</p>
    //                   )}
    //                 </div>
    //               )
    //             ))}
    //           </div>
    //         ))}
    //       </fieldset>
    //     ))}
    //     <button
    //       type="submit"
    //       style={{
    //         backgroundColor: '#4CAF50',   // Green background
    //         color: 'white',               // White text
    //         padding: '10px 20px',         // Padding
    //         border: 'none',               // No border
    //         borderRadius: '4px',          // Rounded corners
    //         cursor: 'pointer',            // Pointer cursor on hover
    //         fontSize: '16px',             // Font size
    //       }}
    //     >
    //       Submit
    //     </button>
    //   </form>
    // </FormProvider>
  );
};

export default MyForm;
