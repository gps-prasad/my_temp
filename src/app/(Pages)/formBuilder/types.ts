export type FormField = {
  active: boolean;
  dictSysId: string;
  display: boolean;
  displayValue: string;
  display_type: string;
  display_type_label: string;
  id: string;
  existing: boolean;
  label: string;
  mandatory: boolean;
  max_length: number;
  name: string;
  prefix: string;
  read_only: boolean;
  tableLabel: string;
  tableName: string;
  type: string;
  user_dynamic_default: boolean;
  value: string;
  sysUpdatedDisplayValue: string;
};


export type FormRow = {
  items: FormField[];
};

export type FormSection = {
  id: string;
  caption: string,
  captionDisplay: string,
  rows: FormRow[];
};