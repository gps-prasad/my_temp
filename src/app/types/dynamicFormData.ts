/**
 * Interface for a single form item (input field).
 */
export type FormItem = {
    active: boolean;
    dictSysId: string;
    display: boolean;
    displayValue: string;
    display_type: string;
    display_type_label: string
    id: string;
    existing: boolean;
    label: string;
    mandatory: boolean;
    max_length: number;
    name: string;
    options?: any[];
    prefix: string;
    read_only: boolean;
    tableLabel: string;
    tableName: string;
    type: string;
    user_dynamic_default: boolean;
    value: string;
    sysUpdatedDisplayValue: string;
  };
  
  /**
   * Interface for a row within a form section, containing an array of form items.
   */
  export interface FormRow {
    items: FormItem[];
  }
  
  /**
   * Interface for a form section, containing a caption and an array of rows.
   */
  export interface FormSection {
    id: string;
    name: string;
    display: boolean;
    caption: string;
    captionDisplay: string;
    rows: FormRow[];
  }
  
  /**
   * Main interface for the entire dynamic form data structure.
   */
  export interface FormData {
    title: string;
    sections: FormSection[];
  }