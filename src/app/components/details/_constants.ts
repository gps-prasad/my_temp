export const classFormFieldsData = {
    id: "section-1",
    title:"Class",
    sections :[
      {
        id: "section-1",
        caption: "Class Details",
        captionDisplay: "Class Info",
        rows: [
          {
            items: [
              {
                id: "field-className",
                name: "className",
                label: "Class Name",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 100,
                tableLabel: "Classes",
                tableName: "class",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-grade",
                name: "grade",
                label: "Grade",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Classes",
                tableName: "class",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-subject",
                name: "subject",
                label: "Subject",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Classes",
                tableName: "class",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-teacher",
                name: "teacher",
                label: "Teacher",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Classes",
                tableName: "class",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-year",
                name: "year",
                label: "Year",
                value: new Date().getFullYear(),
                display_type: "number",
                display_type_label: "Number",
                type: "number",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 4,
                tableLabel: "Classes",
                tableName: "class",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          }
        ]
      }
    ]
  }

export const subjectFormFieldsData = {
    id: "section-1",
    title:"Subject",
    caption: "Subject Details",
    captionDisplay: "Subject Info",
    sections: [
        {
        id: "section-1",
        caption: "Subject Details",
        captionDisplay: "Subject Info",
        rows: [
            {
            items: [
                {
                id: "field-subjectName",
                name: "subjectName",
                label: "Subject Name",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 100,
                tableLabel: "Subjects",
                tableName: "subject",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
                }
            ]
            },
            {
            items: [
                {
                id: "field-subjectCode",
                name: "subjectCode",
                label: "Subject Code",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 50,
                tableLabel: "Subjects",
                tableName: "subject",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
                },
                {
                id: "field-department",
                name: "department",
                label: "Department",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Subjects",
                tableName: "subject",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
                }
            ]
            },
            {
            items: [
                {
                id: "field-teacher",
                name: "teacher",
                label: "Teacher",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Subjects",
                tableName: "subject",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
                },
                {
                id: "field-duration",
                name: "duration",
                label: "Duration (in hours)",
                value: "",
                display_type: "number",
                display_type_label: "Number",
                type: "number",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 3,
                tableLabel: "Subjects",
                tableName: "subject",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
                }
            ]
            }
        ]
        }
    ]
};

export const teacherFormFieldsData = {
    id: "section-1",
    caption: "Teacher Details",
    captionDisplay: "Teacher Info",
    sections: [
      {
        id: "section-1",
        caption: "Teacher Details",
        captionDisplay: "Teacher Info",
        rows: [
          {
            items: [
              {
                id: "field-firstName",
                name: "firstName",
                label: "First Name",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 50,
                tableLabel: "Teachers",
                tableName: "teacher",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-lastName",
                name: "lastName",
                label: "Last Name",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 50,
                tableLabel: "Teachers",
                tableName: "teacher",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-email",
                name: "email",
                label: "Email",
                value: "",
                display_type: "email",
                display_type_label: "Email",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 100,
                tableLabel: "Teachers",
                tableName: "teacher",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-gender",
                name: "gender",
                label: "Gender",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Teachers",
                tableName: "teacher",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-department",
                name: "department",
                label: "Department",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Teachers",
                tableName: "teacher",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-subject",
                name: "subject",
                label: "Subject",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Teachers",
                tableName: "teacher",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          }
        ]
      }
    ]
};

export const timeTableDayConfigFormFieldsData = {
    id: "section-1",
    caption: "Day Configuration",
    captionDisplay: "Day Info",
    sections: [
      {
        id: "section-1",
        caption: "Day Configuration",
        captionDisplay: "Day Info",
        rows: [
          {
            items: [
              {
                id: "field-timeTable",
                name: "timeTable",
                label: "Time Table",
                value: "Summer School Timetable",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: false,
                read_only: true,
                display: true,
                max_length: 100,
                tableLabel: "Day Configurations",
                tableName: "day_configuration",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-weekday",
                name: "weekday",
                label: "Weekday",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Day Configurations",
                tableName: "day_configuration",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-periodsCount",
                name: "periodsCount",
                label: "Periods Count",
                value: "",
                display_type: "number",
                display_type_label: "Number",
                type: "number",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 2,
                tableLabel: "Day Configurations",
                tableName: "day_configuration",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-periodDuration",
                name: "periodDuration",
                label: "Period Duration (min)",
                value: "",
                display_type: "number",
                display_type_label: "Number",
                type: "number",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 3,
                tableLabel: "Day Configurations",
                tableName: "day_configuration",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-dayType",
                name: "dayType",
                label: "Day Type",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Day Configurations",
                tableName: "day_configuration",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-comments",
                name: "comments",
                label: "Comments",
                value: "",
                display_type: "text",
                display_type_label: "Text Area",
                type: "string",
                mandatory: false,
                read_only: false,
                display: true,
                max_length: 500,
                tableLabel: "Day Configurations",
                tableName: "day_configuration",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          }
        ]
      }
    ]
  };
  
export const timeTableHolidayFormFieldsData = {
id: "section-1",
caption: "Holiday Details",
captionDisplay: "Holiday Info",
sections: [
    {
    id: "section-1",
    caption: "Holiday Details",
    captionDisplay: "Holiday Info",
    rows: [
        {
        items: [
            {
            id: "field-reason",
            name: "reason",
            label: "Reason",
            value: "",
            display_type: "text",
            display_type_label: "Text",
            type: "string",
            mandatory: true,
            read_only: false,
            display: true,
            max_length: 200,
            tableLabel: "Holidays",
            tableName: "holiday",
            existing: false,
            active: true,
            user_dynamic_default: false,
            sysUpdatedDisplayValue: null
            },
            {
            id: "field-date",
            name: "date",
            label: "Date",
            value: "",
            display_type: "date",
            display_type_label: "Date",
            type: "date",
            mandatory: true,
            read_only: false,
            display: true,
            max_length: null,
            tableLabel: "Holidays",
            tableName: "holiday",
            existing: false,
            active: true,
            user_dynamic_default: false,
            sysUpdatedDisplayValue: null
            }
        ]
        }
    ]
    }
]
};

export const timeTablePeriodFormFieldsData = {
    id: "section-1",
    caption: "Period Details",
    captionDisplay: "Period Info",
    sections: [
      {
        id: "section-1",
        caption: "Period Details",
        captionDisplay: "Period Info",
        rows: [
          {
            items: [
              {
                id: "field-day",
                name: "day",
                label: "Day",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 0,
                tableLabel: "Periods",
                tableName: "period",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-startTime",
                name: "startTime",
                label: "Start Time",
                value: "",
                display_type: "time",
                display_type_label: "Time",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 10,
                tableLabel: "Periods",
                tableName: "period",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-endTime",
                name: "endTime",
                label: "End Time",
                value: "",
                display_type: "time",
                display_type_label: "Time",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 10,
                tableLabel: "Periods",
                tableName: "period",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-comments",
                name: "comments",
                label: "Comments",
                value: "",
                display_type: "text",
                display_type_label: "Text Area",
                type: "string",
                mandatory: false,
                read_only: false,
                display: true,
                max_length: 500,
                tableLabel: "Periods",
                tableName: "period",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          }
        ]
      }
    ]
  };

  export const announcementFormFieldsData = {
    id: "section-1",
    caption: "Notice Details",
    captionDisplay: "Send Notice",
    sections: [
      {
        id: "section-1",
        caption: "Notice Details",
        captionDisplay: "Send Notice",
        rows: [
          {
            items: [
              {
                id: "field-to",
                name: "to",
                label: "To",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 200,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-subject",
                name: "subject",
                label: "Subject",
                value: "",
                display_type: "text",
                display_type_label: "Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 300,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-noticeType",
                name: "noticeType",
                label: "Type",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 100,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-importance",
                name: "importance",
                label: "Importance",
                value: "",
                display_type: "choice",
                display_type_label: "Select",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 50,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-body",
                name: "body",
                label: "Body",
                value: "",
                display_type: "rich_text",
                display_type_label: "Rich Text",
                type: "string",
                mandatory: true,
                read_only: false,
                display: true,
                max_length: 5000,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          },
          {
            items: [
              {
                id: "field-sendEmail",
                name: "sendEmail",
                label: "Send via Email",
                value: false,
                display_type: "boolean",
                display_type_label: "Checkbox",
                type: "boolean",
                mandatory: false,
                read_only: false,
                display: true,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              },
              {
                id: "field-sendWhatsapp",
                name: "sendWhatsapp",
                label: "Send via WhatsApp",
                value: false,
                display_type: "boolean",
                display_type_label: "Checkbox",
                type: "boolean",
                mandatory: false,
                read_only: false,
                display: true,
                tableLabel: "Notices",
                tableName: "notice",
                existing: false,
                active: true,
                user_dynamic_default: false,
                sysUpdatedDisplayValue: null
              }
            ]
          }
        ]
      }
    ]
  };

export const timeTableConfigurationFormFieldsData = {
id: "section-1",
caption: "Time Configuration",
captionDisplay: "Add Time Configuration",
sections: [
    {
    id: "section-1",
    caption: "Time Configuration",
    captionDisplay: "Add Time Configuration",
    rows: [
        {
        items: [
            {
            id: "field-name",
            name: "name",
            label: "Name",
            value: "",
            display_type: "text",
            display_type_label: "Text",
            type: "string",
            mandatory: true,
            read_only: false,
            display: true,
            max_length: 150,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            }
        ]
        },
        {
        items: [
            {
            id: "field-effectiveStartDate",
            name: "effectiveStartDate",
            label: "Effective Start Date",
            value: "",
            display_type: "date",
            display_type_label: "Date",
            type: "date",
            mandatory: true,
            read_only: false,
            display: true,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            },
            {
            id: "field-startTime",
            name: "startTime",
            label: "Start Time",
            value: "",
            display_type: "time",
            display_type_label: "Time",
            type: "time",
            mandatory: true,
            read_only: false,
            display: true,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            }
        ]
        },
        {
        items: [
            {
            id: "field-effectiveEndDate",
            name: "effectiveEndDate",
            label: "Effective End Date",
            value: "",
            display_type: "date",
            display_type_label: "Date",
            type: "date",
            mandatory: true,
            read_only: false,
            display: true,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            },
            {
            id: "field-endTime",
            name: "endTime",
            label: "End Time",
            value: "",
            display_type: "time",
            display_type_label: "Time",
            type: "time",
            mandatory: true,
            read_only: false,
            display: true,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            }
        ]
        },
        {
        items: [
            {
            id: "field-periodsCount",
            name: "periodsCount",
            label: "Periods Count",
            value: "",
            display_type: "number",
            display_type_label: "Number",
            type: "integer",
            mandatory: true,
            read_only: false,
            display: true,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            },
            {
            id: "field-defaultPeriodDuration",
            name: "defaultPeriodDuration",
            label: "Default Period Duration (min)",
            value: "",
            display_type: "number",
            display_type_label: "Number",
            type: "integer",
            mandatory: true,
            read_only: false,
            display: true,
            tableLabel: "Time Config",
            tableName: "time_config",
            existing: false,
            active: true
            }
        ]
        }
    ]
    }
]
};

export const uiActionFormFieldsData = {
    id: "section-1",
    title: "UI Action",
    sections: [
      {
        id: "section-1",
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

export const timeTableDesignerFormFieldsData = {
    id: "section-1",
    caption: "Add Table",
    captionDisplay: "Add New Table",
    sections: [
      {
        id: "section-1",
        caption: "Table Details",
        rows: [
          {
            items: [
              {
                id: "field-label",
                name: "label",
                label: "Label",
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
                id: "field-name",
                name: "name",
                label: "Name",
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
                id: "field-extension",
                name: "extension",
                label: "Extension",
                value: "",
                display_type: "select",
                display_type_label: "Select",
                type: "string",
                mandatory: false,
                read_only: false,
                display: true,
                options: [] // You can populate this with `tableNames` dynamically
              }
            ]
          },
          {
            items: [
              {
                id: "field-fields",
                name: "fields",
                label: "Fields",
                value: [],
                display_type: "field_selector",
                display_type_label: "Field Selector",
                type: "array",
                mandatory: false,
                read_only: false,
                display: true,
                options: [] // You can populate this with `fieldOptions` dynamically
              }
            ]
          }
        ]
      }
    ]
};
  
  
  
  
  
  
  