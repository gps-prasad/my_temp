import { FormItem,FormSection } from "@/app/types/dynamicFormData";
import { FormField, FormRow } from "../../types";

export default class ConnectForm {
  private sections: any;
  private setSections: any;
  private getValues: any;
  private setValues: any;
  private setError: any;
  private fieldHelperText:any;
  private clearErrors: any;
  private setFieldHelperText: any;
  private errors:any;
  private saveButton:any;
  constructor(
    sections: any,
    setSections: any,
    getValues: any,
    setValues: any,
    setError: any,
    fieldHelperText:any,
    clearErrors: any,
    setFieldHelperText: any,
    errors:any,
  ) {
    this.sections = sections;
    this.setSections = setSections;
    this.getValues = getValues;
    this.setValues = setValues;
    this.setError = setError;
    this.fieldHelperText = fieldHelperText;
    this.clearErrors = clearErrors;
    this.setFieldHelperText = setFieldHelperText;
    this.errors = errors;
  }

    // 1. Get/Set Field Values
    getValue(fieldName: string) {
      return this.getValues(fieldName);
    }
  
    setValue(fieldName: string, value: any) {
      this.setValues(fieldName, value)
    }
  
    getDisplayValue(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return item.displayValue;
            }
          }
        }
      }
      return null;
    }
  
    setDisplayValue(fieldName: string, value: any) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormField) =>
              item.name === fieldName
                ? { ...item, displayValue: value }
                : item
            )
          }))
        }))
      );
    }
  
    clearValue(fieldName: string) {
      this.setValue(fieldName, '');
    }
  
    // 2. Show/Hide Fields
    setVisible(fieldName: string, visible: boolean) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, display: visible }
                : item
            )
          }))
        }))
      );
    }
  
    isVisible(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return item.display===true?'true':'false';
            }
          }
        }
      }
      return null;
    }
  
    // 3. Enable/Disable Fields
    setDisabled(fieldName: string, disabled: boolean) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, read_only: disabled }
                : item
            )
          }))
        }))
      );
    }
  
    isDisabled(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return item.read_only;
            }
          }
        }
      }
      return null;
    }
  
    // 4. Mandatory & Read-Only
    setMandatory(fieldName: string, mandatory: boolean) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, mandatory: mandatory }
                : item
            )
          }))
        }))
      );
    }
  
    isMandatory(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return item.mandatory;
            }
          }
        }
      }
      return null;
    }

    setRequired(fieldName: string, mandatory: boolean) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, mandatory: mandatory }
                : item
            )
          }))
        }))
      );
    }
  
    isRequired(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return item.mandatory;
            }
          }
        }
      }
      return null;
    }
  
    setReadOnly(fieldName: string, readOnly: boolean) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, read_only: readOnly }
                : item
            )
          }))
        }))
      );
    }
  
    isReadOnly(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return item.read_only;
            }
          }
        }
      }
      return null;
    }

    setIsEditable(fieldName: string, editable: boolean) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, read_only: true }
                : item
            )
          }))
        }))
      );
    }
  
    isEditable(fieldName: string) {
      for (const section of this.sections.current) {
        for (const row of section.rows) {
          for (const item of row.items) {
            if (item.name === fieldName) {
              return !item.read_only;
            }
          }
        }
      }
      return null;
    }
  
    // 5. Clear/Reset Fields
    clearMessages() {
      this.clearErrors();
    }
  
    clearOptions(fieldName: string) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName
                ? { ...item, options: [] }
                : item
            )
          }))
        }))
      );
    }
  
    // 6. Field Options (Choice Fields)
    addOption(fieldName: string, value: any, label: string, index?: number) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName && item.options
                ? { ...item, options: [...item.options, { value, label } ] }
                : item
            )
          }))
        }))
      );
    }
  
    removeOption(fieldName: string, value: any) {
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) => ({
          ...section,
          rows: section.rows.map((row:FormRow) => ({
            ...row,
            items: row.items.map((item:FormItem) =>
              item.name === fieldName && item.options
                ? { ...item, options: item.options.filter((option: any) => option.value !== value) }
                : item
            )
          }))
        }))
      );
    }
  
    // 7. Sections and Form Behavior
    setSectionDisplay(sectionName: string, display: boolean) {
      console.log(sectionName,display)
      this.setSections((prev:FormSection[]) =>
        prev.map((section:FormSection) =>
          section.name === sectionName
            ? { ...section, display: display }
            : section
        )
      );
    }
  
    showFieldMsg(fieldName: string, message: string, type: 'info' | 'error') {
      if (type === 'error') {
        this.setError(fieldName, {
          type: 'manual',
          message: message
        });
      }
      else if (type === 'info') {
        this.setFieldHelperText((prev:any) => ({...prev,[fieldName]:message}))
      }
    }
  
    hideFieldMsg(fieldName: string) {
      this.setFieldHelperText((prev:any) => ({...prev,[fieldName]:undefined}))
      this.clearErrors(fieldName);
    }
  
    // 8. Save Behavior
    save() {
      this.saveButton.current.click()
    }

  
    // 9. Miscellaneous / Advanced
    getTableName() {
      // Implement if needed
    }
  
    isNewRecord() {
      // Implement if needed
    }
  
    isUserRole(role: string) {
      // Implement if needed
    }
  }
  