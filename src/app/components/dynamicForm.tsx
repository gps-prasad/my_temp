'use client'
import React, { useEffect, useImperativeHandle, useState } from "react";
import * as Yup from 'yup';
import { Controller, useForm } from "react-hook-form";
import { TextField, Button, FormControl, FormHelperText, NativeSelect, styled, InputBase, Container, Typography, Select, MenuItem, Accordion, AccordionSummary, AccordionDetails, Checkbox, useTheme } from "@mui/material";
import Styles from './component11.module.css';  // Changed import alias and path
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { MuiTelInput } from 'mui-tel-input';
import CustomRichTextEditor from "./richTextEditor/editor";
import CustomTextField from "./forms/customTextField";
import CustomInputLabel from "./forms/customInputLabel";
import CustomSelect from "./forms/customSelect";
import CustomAsteriskIcon from "../svg_icons/icons";
import ConnectForm from "../(Pages)/formBuilder/preview/_utils/ConnectFormValidation";
const formData = {
  title:'Dynamic Form',
  sections : [
  {
    id: "section-1",
    display: true,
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
          }
        ]
      }
    ]
  },
  {
    id: "section-2",
    display: true,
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
    display: true,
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


const DynamicForm: React.FC<{formData:any,scripts?:any,refreshKey?:any,submitButtonRef?:React.RefObject<HTMLButtonElement | null>}> = ({formData,scripts,refreshKey,submitButtonRef}) => {

  const methods = useForm<{ [x: string]: string }>();
  const formHandlerRef = React.useRef<any>(null);
  const formValidationClassRef = React.useRef<any>(null);
  const saveButtonRef = React.useRef<HTMLButtonElement | null>(null);

  const { control, handleSubmit, register, reset, setValue, getValues, setError, watch, clearErrors, formState: { errors } } = methods
  const [sections, setSections] = useState<any>(formData.sections);
  const [loading,setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [fieldHelperText,setFieldHelperText] = useState<Record<string,string>>({"table":"Invalid table ID"})
  const theme = useTheme()
  const sectionsRef = React.useRef(sections);
  const fieldHelperTextRef = React.useRef(fieldHelperText);

  const metaData = {
    userId:localStorage.getItem("userId") || "",
    role:localStorage.getItem("role") || "",
    recordId:localStorage.getItem("recordId") || "",
    tableName:'abc',
    isNewRecord:true,
  }

  useEffect(() => {
    sectionsRef.current = sections;
  }, [sections]);

  useEffect(() => {
    fieldHelperTextRef.current = fieldHelperText;
  }, [fieldHelperText]);

  useEffect(() => {
    reset();
    setSections(formData.sections);
    setRefresh(prev => !prev);
  }, [refreshKey]);

  useEffect(() => {
    if (typeof setValue === 'function' && formData) {
      formHandlerRef.current = formData
      setLoading(false)
    }
  }, [setValue,formData]);

  useEffect(() => {
    formValidationClassRef.current = new ConnectForm(
      sectionsRef,
      setSections,
      getValues,
      setValue,
      setError,
      fieldHelperTextRef,
      clearErrors,
      setFieldHelperText,
      errors,
    );
  }, []);

  const onchangeScriptHandler = (fieldName:string,oldValue:string,newValue:string) => {
    try {
      const cForm = formValidationClassRef.current;
      const fieldScripts = scripts?.onChange?.[fieldName]
      for (let i=0;i<fieldScripts.length;i++){
        if (fieldScripts[i]){
          const script = fieldScripts[i]
          if (script.script) {
            const func = new Function('cForm','fieldName','oldValue','newValue','isLoading', script.script);
            func(cForm,fieldName,oldValue,newValue,loading)
          }
        }
      }
    } catch (error) {
      console.error("Error executing onchange script:", error);
    }
  }

  const onSubmit = async (data:any) => {
    setIsSubmitting(true);
    try {
      for (let i=0;i<scripts?.onSubmit?.length;i++){
        if (scripts?.onSubmit[i]){
          const cForm = formValidationClassRef.current;
          const func = new Function('cForm', scripts?.onSubmit[i].script);
          func(cForm)
        }
      }
    } catch (error) {
      console.error("Error executing onLoad script:", error);
    }
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (scripts) {
      try {
        for (let i=0;i<scripts?.onLoad?.length;i++){
          if (scripts?.onLoad[i]){
            const cForm = formValidationClassRef.current;
            const func = new Function('cForm', scripts?.onLoad[i].script);
            func(cForm)
          }
        }
      } catch (error) {
        console.error("Error executing onLoad script:", error);
      }
    }
  }, [refresh]);

  return (
  <Container className={Styles.dynFormContainer}>

    <form onSubmit={handleSubmit(onSubmit)} className={Styles.dynForm}>
    {sections.map((section: any, sectionIndex: number) => (
      section.display && <Accordion className={Styles.dynAccordion} defaultExpanded key={section.id}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} className={Styles.dynAccordionSummary}>
          <Typography variant="h6" className={Styles.dynAccordionSummaryTitle}>{section.captionDisplay}</Typography>
        </AccordionSummary>

        <AccordionDetails className={Styles.dynAccordionDetails}>
          {section.rows.map((row: any, rowIndex: number) => (
            <React.Fragment key={rowIndex}>
              {row.items.map((field: any, fieldIndex: number) => {
                const { display_type, label, name, placeholder, read_only } = field;
                return (
                  <div key={fieldIndex} className={`${row.items.length === 1? Styles.dynInputFieldColSpan2:Styles.dynInputFieldColSpan1} ${field.display?'':Styles.dynFormFieldHide}`}>
                    {display_type === "text" || display_type === 'text-area' || display_type === "email" || display_type === "number" || display_type === "date" || display_type === "datetime-local" ? (
                      <div className={row.items.length === 1? Styles.dynInputFieldColSpan1:Styles.dynInputFieldColSpan2}>
                        <CustomInputLabel htmlFor={name}>{label}{field.mandatory && <span style={{color:'red'}}><CustomAsteriskIcon color="primary" /></span>}</CustomInputLabel>
                        <Controller
                          name={name}
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <CustomTextField
                              {...field}
                              fullWidth
                              disabled={read_only}
                              onChange={(e) => {
                                const prevValue = watch(name)
                                field.onChange(e);
                                onchangeScriptHandler(name,prevValue,e.target.value)
                              }}
                              multiline={display_type === 'text-area'}
                              rows={display_type === 'text-area' ? 3 : undefined}
                              size="small"
                              variant="outlined"
                              type={display_type}
                              placeholder={placeholder}
                              error={!!errors[name]}
                              helperText={errors[name]?.message}
                            />
                          )}
                        />
                      </div>
                    ) : display_type === "choice" ? (
                      <div className={Styles.dynInputField}>
                        <CustomInputLabel htmlFor={name}>{label}{field.mandatory && <span style={{color:'red'}}><CustomAsteriskIcon color="primary" /></span>}</CustomInputLabel>
                        <FormControl fullWidth variant="outlined" error={!!errors[name]}>
                          <Controller
                            name={name}
                            control={control}
                            render={({ field }) => (
                              <CustomSelect {...field} size="small" displayEmpty disabled={read_only}>
                                <MenuItem value={1}>1</MenuItem>
                                <MenuItem value={2}>2</MenuItem>
                              </CustomSelect>
                            )}
                          />
                          {errors[name] && <FormHelperText>{errors[name]?.message}</FormHelperText>}

                        </FormControl>
                      </div>
                    ) : display_type === "phone" ? (
                      <div className={Styles.dynInputField}>
                        <CustomInputLabel htmlFor={name}>{label}{field.mandatory && <span style={{color:'red'}}><CustomAsteriskIcon color="primary" /></span>}</CustomInputLabel>
                        <Controller
                          name={name}
                          control={control}
                          render={({ field }) => (
                            <MuiTelInput
                              {...field}
                              // onChange={(value) => handlePhoneNumberChange(name, value)}
                              value={field.value}
                              disabled={read_only}
                              className={Styles.dynTelInput}
                              defaultCountry="IN"
                              size="small"
                              error={!!errors[name]}
                            />
                          )}
                        />
                      </div>
                    ) : display_type === "checkbox"? (
                      <div className={Styles.dynInputField}>
                        <FormControl error={!!errors[name]} className={Styles.dynCheckboxContainer}>
                          <div className={Styles.dynCheckboxContainer}>
                            <Checkbox disabled={read_only} className={Styles.dynCheckbox} id={name} {...register(name)} />
                            <CustomInputLabel htmlFor={name} className={Styles.dynCheckboxLabel}>{label}</CustomInputLabel>
                          </div>
                          {errors[name] && <FormHelperText>{errors[name]?.message}</FormHelperText>}

                        </FormControl>
                      </div>
                    ) : display_type === "boolean" ? (
                      <div className={Styles.dynInputField}>
                      <CustomInputLabel htmlFor={name}>{label}{field.mandatory && <span style={{color:'red'}}><CustomAsteriskIcon color="primary" /></span>}</CustomInputLabel>
                      <FormControl fullWidth variant="outlined" error={!!errors[name]}>
                        <Controller
                          name={name}
                          control={control}
                          render={({ field }) => (
                            <CustomSelect {...field} size="small" displayEmpty disabled={read_only}>
                              <MenuItem value="" disabled>Select {label}</MenuItem>
                              {/* Replace with dynamic options if needed */}
                              <MenuItem value={"true"}>True</MenuItem>
                              <MenuItem value={"false"}>False</MenuItem>
                            </CustomSelect>
                          )}
                        />
                        {errors[name] && <FormHelperText>{errors[name]?.message}</FormHelperText>}
                      </FormControl>
                    </div>
                    ) : display_type === "HTML" ? (
                      <div className={Styles.dynInputField}>
                        <CustomInputLabel htmlFor={name}>{label}{field.mandatory && <span style={{color:'red'}}><CustomAsteriskIcon color="primary" /></span>}</CustomInputLabel>
                        <Controller
                          name={name}
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <CustomRichTextEditor
                              placeholder="Enter your content..."
                              value={field.value}
                              enableMenuBar={true}
                              onChange={field.onChange}
                            />
                          )}
                        />
                      </div>
                    ) : null}
                    {fieldHelperText[name as keyof typeof fieldHelperText] && <FormHelperText className={Styles.dynFieldHelperText} style={{color:theme.palette.primary.main,background:theme.palette.divider}}>{fieldHelperText[name as keyof typeof fieldHelperText]}</FormHelperText>}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </AccordionDetails>
      </Accordion>
    ))}
    <button type="submit" style={{ display: 'none' }} ref={submitButtonRef} />
    <button type="submit" style={{ display: 'none' }} ref={saveButtonRef} />
    </form>
  </Container>
  );
};

export default DynamicForm;