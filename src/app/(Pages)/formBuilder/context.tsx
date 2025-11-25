'use client';

import React, { createContext, useContext, useState } from 'react';
import {  FormField, FormRow, FormSection } from './types';


const response = [
  {
    "id": "section-1",
    "caption": "User Information",
    "captionDisplay": "User Info",
    "rows": [
      {
        "items": [
          {
            "active": true,
            "dictSysId": "abc123",
            "display": true,
            "displayValue": "John Doe",
            "display_type": "text",
            "display_type_label": "Text",
            "id": "field-12",
            "existing": true,
            "label": "Full Name",
            "mandatory": true,
            "max_length": 100,
            "name": "full_name",
            "prefix": "",
            "read_only": false,
            "tableLabel": "User",
            "tableName": "user",
            "type": "string",
            "user_dynamic_default": false,
            "value": "John Doe",
            "sysUpdatedDisplayValue": "2025-06-01 10:00 AM"
          }
        ]
      },
      {
        "items": [
          {
            "active": true,
            "dictSysId": "def456",
            "display": true,
            "displayValue": "john.doe@example.com",
            "display_type": "email",
            "display_type_label": "Email",
            "id": "field-13",
            "existing": true,
            "label": "Email",
            "mandatory": true,
            "max_length": 100,
            "name": "email",
            "prefix": "",
            "read_only": false,
            "tableLabel": "User",
            "tableName": "user",
            "type": "string",
            "user_dynamic_default": false,
            "value": "john.doe@example.com",
            "sysUpdatedDisplayValue": "2025-06-01 10:00 AM"
          }
        ]
      }
    ]
  },
  {
    "id": "section-2",
    "caption": "Account Settings",
    "captionDisplay": "Settings",
    "rows": [
      {
        "items": [
          {
            "active": true,
            "dictSysId": "ghi789",
            "display": true,
            "displayValue": "Enabled",
            "display_type": "boolean",
            "display_type_label": "Checkbox",
            "id": "field-11",
            "existing": true,
            "label": "Account Active",
            "mandatory": false,
            "max_length": 0,
            "name": "account_active",
            "prefix": "",
            "read_only": false,
            "tableLabel": "Account",
            "tableName": "account",
            "type": "boolean",
            "user_dynamic_default": false,
            "value": "true",
            "sysUpdatedDisplayValue": "2025-06-01 10:00 AM"
          }
        ]
      }
    ]
  }
]

const dummyFormFields: FormField[] = [
  {
    active: true,
    dictSysId: 'f003',
    display: true,
    displayValue: '30',
    display_type: 'number',
    display_type_label: 'Number',
    id: 'field-3',
    existing: true,
    label: 'Age',
    mandatory: false,
    max_length: 3,
    name: 'age',
    prefix: '',
    read_only: false,
    tableLabel: 'Profile',
    tableName: 'profile',
    type: 'integer',
    user_dynamic_default: false,
    value: '30',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f004',
    display: true,
    displayValue: 'true',
    display_type: 'boolean',
    display_type_label: 'Checkbox',
    id: 'field-4',
    existing: true,
    label: 'Subscribed',
    mandatory: false,
    max_length: 0,
    name: 'subscribed',
    prefix: '',
    read_only: false,
    tableLabel: 'Marketing',
    tableName: 'marketing',
    type: 'boolean',
    user_dynamic_default: false,
    value: 'true',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f005',
    display: true,
    displayValue: 'New York',
    display_type: 'text',
    display_type_label: 'Text',
    id: 'field-5',
    existing: true,
    label: 'City',
    mandatory: true,
    max_length: 50,
    name: 'city',
    prefix: '',
    read_only: false,
    tableLabel: 'Address',
    tableName: 'address',
    type: 'string',
    user_dynamic_default: false,
    value: 'New York',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f006',
    display: true,
    displayValue: '2025-06-01',
    display_type: 'date',
    display_type_label: 'Date',
    id: 'field-6',
    existing: true,
    label: 'Join Date',
    mandatory: false,
    max_length: 0,
    name: 'join_date',
    prefix: '',
    read_only: false,
    tableLabel: 'Employee',
    tableName: 'employee',
    type: 'date',
    user_dynamic_default: false,
    value: '2025-06-01',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f007',
    display: true,
    displayValue: 'Admin',
    display_type: 'select',
    display_type_label: 'Dropdown',
    id: 'field-7',
    existing: true,
    label: 'Role',
    mandatory: true,
    max_length: 0,
    name: 'role',
    prefix: '',
    read_only: false,
    tableLabel: 'Access',
    tableName: 'access',
    type: 'choice',
    user_dynamic_default: false,
    value: 'Admin',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f008',
    display: true,
    displayValue: 'Lorem ipsum',
    display_type: 'textarea',
    display_type_label: 'Textarea',
    id: 'field-8',
    existing: true,
    label: 'Bio',
    mandatory: false,
    max_length: 500,
    name: 'bio',
    prefix: '',
    read_only: false,
    tableLabel: 'Profile',
    tableName: 'profile',
    type: 'text',
    user_dynamic_default: false,
    value: 'Lorem ipsum',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f009',
    display: true,
    displayValue: 'false',
    display_type: 'boolean',
    display_type_label: 'Checkbox',
    id: 'field-9',
    existing: true,
    label: 'Receive Newsletter',
    mandatory: false,
    max_length: 0,
    name: 'receive_newsletter',
    prefix: '',
    read_only: false,
    tableLabel: 'Preferences',
    tableName: 'preferences',
    type: 'boolean',
    user_dynamic_default: false,
    value: 'false',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  },
  {
    active: true,
    dictSysId: 'f010',
    display: true,
    displayValue: 'Engineer',
    display_type: 'text',
    display_type_label: 'Text',
    id: 'field-10',
    existing: true,
    label: 'Position',
    mandatory: false,
    max_length: 100,
    name: 'position',
    prefix: '',
    read_only: false,
    tableLabel: 'Work',
    tableName: 'work',
    type: 'string',
    user_dynamic_default: false,
    value: 'Engineer',
    sysUpdatedDisplayValue: '2025-06-01 10:00 AM',
  }
];


type FormBuilderContextType = {
  fields: FormField[];
  setFields: React.Dispatch<React.SetStateAction<FormField[]>>;
  draggedItem: null;
  setDraggedItem: React.Dispatch<React.SetStateAction<null>>;
  sections: FormSection[];
  selectedElement: FormRow | FormSection | FormField | null;
  setSelectedElement: React.Dispatch<React.SetStateAction<FormSection | FormRow | FormField | null>>;
  swapPair: (sectionId: string, rowId: number) => void;
  deleteElement: (sectionId: string,rowIndex: number,itemId: string) => void;
  deleteRow: (sectionId: string,rowIndex: number) => void;
  deleteSection: (sectionId: string) => void;
  reorderSectionRows: (sectionId: string,newRows: any[]) => void;
  addElementToSection: (sectionId: string, fieldElement: FormField) => void;
  addElementToCanvas: (fieldElement: FormField) => void;
  addRowToCanvas: (row: FormRow) => void;
  setSectionCaption: (sectionId: string, caption: string) => void;
  addElementToRowInSection: (sectionId: string,rowIndex: number, fieldElement: FormField) => void;
  reorderDifferentSectionRows: (oldSectionId: string, newSectionId: string, oldSectionRows: FormRow[], newSectionRows: FormRow[]) => void;
  reorderSections: (newSections: FormSection[]) => void;
  updateRowItems: (sectionId: string, rowIndex: number, newItems: FormField[]) => void;
};

const FormBuilderContext = createContext<FormBuilderContextType | null>(null);

export const FormBuilderProvider = ({ children }: { children: React.ReactNode }) => {
    const [fields,setFields] = useState<FormField[]>(dummyFormFields)
    const [sections, setSections] = useState<FormSection[]>(response);
    const [selectedElement,setSelectedElement] = useState<FormRow | FormSection | FormField | null>(null);
    const [draggedItem, setDraggedItem] = useState(null);

    const addRowToCanvas = (row: FormRow) => {
      const newSection = {
        id: `section-${Date.now()}`,
        caption:'',
        captionDisplay:'',
        rows: [row],
      };
      setSections(prev => [...prev,newSection]);
      };

    const addElementToRowInSection = (sectionId: string,rowIndex: number, fieldElement: FormField) => {
        setSections(prev => prev.map(section => {
            if (section.id !== sectionId) return section;
            return {
            ...section,
            rows: section.rows.map((row,index) => {
                if (index === rowIndex && row.items.length < 2) {
                return {
                    ...row,
                    items: [...row.items, fieldElement]
                };
                }
                return row;
            })
            };
        }));
    };

    const addElementToSection = (sectionId: string, fieldElement: FormField) => {
      setSections(prev => prev.map(section => {
          if (section.id !== sectionId) return section;
          return {
          ...section,
          rows: [...section.rows,{items:[fieldElement]}]
          };
          }));
      };

    const addElementToCanvas = (fieldElement: FormField) => {
      const newSection = {
        id: `section-${Date.now()}`,
        caption:'',
        captionDisplay:'',
        rows: [
          {
            items: [fieldElement],
          },
        ],
      };
      setSections(prev => [...prev,newSection]);
      };

    const deleteElement = (sectionId: string,rowIndex: number,itemId: string) => {
        let field:FormField
        setSections(prev => prev.map(section => {
            if (section.id !== sectionId) return section;
            return {
            ...section,
            rows: section.rows.map((row,index) => {
                if (index === rowIndex) {
                return {
                    ...row,
                    items: row.items.filter(item => {
                        if (item.id !== itemId) {
                            return {
                                item
                            }
                        }
                        else {
                            field = item
                        }
                    })
                };
                }
                return row;
            })
            };
        }));
        setFields(prev => [...prev,field])
    }

    const deleteRow = (sectionId: string,rowIndex: number) => {
        let fields:FormField[] = []
        setSections(prev => prev.map(section => {
            if (section.id !== sectionId) return section;
            return {
            ...section,
            rows: section.rows.filter((row,index) => {
                if (index !== rowIndex) {
                return {
                    row
                };
                }
                else {
                    fields = [...row.items]
                }
            })
            };
        }));
        setFields(prev => [...prev,...fields])
    }

    const deleteSection = (sectionId: string) => {
        let fields:FormField[] = []
        setSections(prev => prev.filter(section => {
            if (section.id !== sectionId) return section;
            else {section.rows.map((row)=> fields = [...fields,...row.items])}
        }));
        setFields(prev => [...prev,...fields])
    }

    const swapPair = (sectionId: string, rowId: number) => {
    setSections(prev =>
        prev.map(section => {
        if (section.id !== sectionId) return section;

        return {
            ...section,
            rows: section.rows.map((row,index) => {
            if (index !== rowId) return row;
            if (row.items.length === 2) {
                const swappedItems = [row.items[1], row.items[0]];
                return { ...row, items: swappedItems };
            }

            return row;
            }),
        };
        })
    );
    };

    const setSectionCaption = (sectionId: string, caption: string) => {
        setSections(prev => prev.map(section => {
            if (section.id !== sectionId) return section;
            return {
            ...section,
            caption: caption
            };
        }));
    }


    const reorderSectionRows = (sectionId: string, newRows: any[]) => {
        console.log(sectionId, newRows)
        setSections(prev => prev.map(section => {
            if (section.id !== sectionId) return section;
            return {
            ...section,
            rows: newRows
            };
        }));
    };

    const reorderDifferentSectionRows = (oldSectionId: string, newSectionId: string, oldSectionRows: FormRow[], newSectionRows: FormRow[]) => {
        setSections(prev => prev.map(section => {
            if (section.id === oldSectionId) return {...section,rows: oldSectionRows};
            else if (section.id === newSectionId) return {...section,rows: newSectionRows};
            return section
        }));
    }

    const reorderSections = (newSections: FormSection[]) => {
        setSections(newSections)
    }

    const updateRowItems = (sectionId: string, rowIndex: number, newItems: FormField[]) => {
        console.log(sectionId, rowIndex, newItems)
        setSections(prev => prev.map(section => {
            if (section.id !== sectionId) return section;
            return {
            ...section,
            rows: section.rows.map((row,index) => {
                if (index === rowIndex) {
                return {
                    ...row,
                    items: [...newItems]
                };
                }
                return row;
            })
            };
        }));
    }

  return (
    <FormBuilderContext.Provider value={{ swapPair, deleteElement, deleteRow, reorderSectionRows, sections, selectedElement, setSectionCaption, setSelectedElement, addElementToRowInSection, addElementToSection, addElementToCanvas, addRowToCanvas, reorderDifferentSectionRows, reorderSections, updateRowItems, deleteSection, draggedItem, setDraggedItem, fields, setFields }}>
      {children}
    </FormBuilderContext.Provider>
  );
};

export const useFormBuilder = () => {
  const context = useContext(FormBuilderContext);
  if (!context) {
    throw new Error('useFormBuilder must be used within FormBuilderProvider');
  }
  return context;
};
