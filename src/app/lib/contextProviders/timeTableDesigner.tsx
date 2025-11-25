"use client"
import React, { createContext, useContext, useState } from 'react'
import { TeachersAvailability, WeekSchedule, Weekday } from './_type';

type TimeTableDesigner = {
    teachersAvailability:TeachersAvailability;
    timeTableData:WeekSchedule;
    addSlotToTimetable:(slot:any,period:any)=>void;
    deleteSlotFromTimetable:(slot:any,period:any)=>void;
    openEventModal:boolean;
    setOpenEventModal: React.Dispatch<React.SetStateAction<boolean>>
}

const TimeTableDesignerContext = createContext<TimeTableDesigner | undefined>(undefined);

const availability:TeachersAvailability = {
  'Mathematics': [
    {
      'teacher_id': 'T001',
      'name': 'Alice Johnson',
      'availability': {
        'Monday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Wednesday': [
          '12:00-12:45'
        ],
        'Friday': [
          '08:10-08:45',
          '08:45-09:50',
          '09:50-10:40',
          '10:40-12:00'
        ]
      }
    },
    {
      'teacher_id': 'T011',
      'name': 'Kathy Brown',
      'availability': {
        'Tuesday': [
          '08:10-08:45',
          '08:45-09:50',
          '12:00-12:45'
        ],
        'Thursday': [
          '12:00-12:45'
        ]
      }
    },
    {
      'teacher_id': 'T019',
      'name': 'Samir Malik',
      'availability': {
        'Wednesday': [
          '12:00-12:45'
        ],
        'Friday': [
          
        ]
      }
    }
  ],
  'English': [
    {
      'teacher_id': 'T002',
      'name': 'Brian Smith',
      'availability': {
        'Tuesday': [
          '12:00-12:45'
        ],
        'Thursday': [
          '08:10-08:45',
          '10:40-12:00'
        ],
        'Friday': [
          
        ]
      }
    },
    {
      'teacher_id': 'T012',
      'name': 'Leo Thomas',
      'availability': {
        'Monday': [
          
        ],
        'Wednesday': [
          '08:10-08:45',
          '08:45-09:50'
        ]
      }
    },
    {
      'teacher_id': 'T016',
      'name': 'Paula Brooks',
      'availability': {
        'Wednesday': [
          
        ],
        'Friday': [
          '08:10-08:45',
          '08:45-09:50'
        ]
      }
    }
  ],
  'Physics': [
    {
      'teacher_id': 'T003',
      'name': 'Clara Martinez',
      'availability': {
        'Monday': [
          '12:00-12:45'
        ],
        'Wednesday': [
          '08:10-08:45',
          '08:45-09:50',
          '10:40-12:00'
        ],
        'Thursday': [
          
        ]
      }
    },
    {
      'teacher_id': 'T013',
      'name': 'Maria Garcia',
      'availability': {
        'Tuesday': [
          '12:00-12:45'
        ],
        'Friday': [
          '08:10-08:45'
        ]
      }
    }
  ],
  'Chemistry': [
    {
      'teacher_id': 'T004',
      'name': 'Daniel Lee',
      'availability': {
        'Tuesday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Thursday': [
          '12:00-12:45'
        ],
        'Friday': [
          '08:10-08:45',
          '08:45-09:50'
        ]
      }
    },
    {
      'teacher_id': 'T015',
      'name': 'Oscar Wells',
      'availability': {
        'Thursday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Friday': [
          '12:00-12:45'
        ]
      }
    }
  ],
  'Biology': [
    {
      'teacher_id': 'T005',
      'name': 'Emily Davis',
      'availability': {
        'Monday': [
          
        ],
        'Wednesday': [
          '12:00-12:45'
        ],
        'Friday': [
          '12:00-12:45'
        ]
      }
    },
    {
      'teacher_id': 'T018',
      'name': 'Rita Zhao',
      'availability': {
        'Tuesday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Thursday': [
          
        ]
      }
    }
  ],
  'History': [
    {
      'teacher_id': 'T006',
      'name': 'Frank Nguyen',
      'availability': {
        'Tuesday': [
          '12:00-12:45'
        ],
        'Wednesday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Thursday': [
          '08:10-08:45',
          '08:45-09:50'
        ]
      }
    },
    {
      'teacher_id': 'T017',
      'name': 'Quentin Moss',
      'availability': {
        'Monday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Thursday': [
          '12:00-12:45'
        ]
      }
    }
  ],
  'Geography': [
    {
      'teacher_id': 'T007',
      'name': 'Grace Kim',
      'availability': {
        'Monday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Tuesday': [
          
        ],
        'Friday': [
          '12:00-12:45'
        ]
      }
    }
  ],
  'Computer Science': [
    {
      'teacher_id': 'T008',
      'name': 'Henry Patel',
      'availability': {
        'Wednesday': [
          '12:00-12:45'
        ],
        'Thursday': [
          
        ],
        'Friday': [
          
        ]
      }
    },
    {
      'teacher_id': 'T014',
      'name': 'Nina Singh',
      'availability': {
        'Monday': [
          '12:00-12:45'
        ],
        'Wednesday': [
          
        ]
      }
    }
  ],
  'Art': [
    {
      'teacher_id': 'T009',
      'name': 'Irene White',
      'availability': {
        'Monday': [
          '12:00-12:45'
        ],
        'Tuesday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Thursday': [
          '12:00-12:45'
        ]
      }
    },
    {
      'teacher_id': 'T020',
      'name': 'Tanya Evans',
      'availability': {
        'Tuesday': [
          '12:00-12:45'
        ],
        'Thursday': [
          '08:10-08:45',
          '08:45-09:50'
        ]
      }
    }
  ],
  'Physical Education': [
    {
      'teacher_id': 'T010',
      'name': 'Jack Robinson',
      'availability': {
        'Tuesday': [
          '08:10-08:45',
          '08:45-09:50',
          '10:40-12:00'
        ],
        'Wednesday': [
          '08:10-08:45',
          '08:45-09:50'
        ],
        'Friday': [
          '08:10-08:45',
          '08:45-09:50'
        ]
      }
    }
  ]
}

const config:WeekSchedule = {
    "Monday": {
    },
    "Tuesday": {
    },
    "Wednesday": {
    },
    "Thursday": {
    },
    "Friday": {
    },
}

const events:WeekSchedule = {
    "Monday": {
    },
    "Tuesday": {
    },
    "Wednesday": {
    },
    "Thursday": {
    },
    "Friday": {
    },
}



export default function TimeTableDesignerProvider({ children }: { children: React.ReactNode }) {
    const [teachersAvailability,setTeachersAvailability] = useState<TeachersAvailability>(availability);
    const [timeTableData,setTimeTableData] = useState(config);
    const [openEventModal,setOpenEventModal] = useState(false);
    const addSlotToTimetable = (slot:any,period:any) => {
      console.log(slot,period)
      setTimeTableData(prev=> {
        return ({
          ...prev,[period.day]:{...prev?.[period.day as Weekday],[period.period.label]:{class:slot.subject,teacher:slot.teacher}}
        })
      })
      setTeachersAvailability((prev) => {
        const subjectTeachers = prev[slot.subject] ?? [];

        const updatedTeachers = subjectTeachers.map((teacher) => {
          if (teacher.teacher_id !== slot.teacher.id) return teacher;
          const currentAvailability = teacher.availability[slot.day] ?? [];
          if (!currentAvailability.includes(slot.timeSlot)) return teacher;
          const modifiedAvailability = currentAvailability.filter((av)=>av!==slot.timeSlot)
          return {
            ...teacher,
            availability: {
              ...teacher.availability,
              [slot.day]: [...modifiedAvailability],
            },
          };
        });
        return {...prev,[slot.subject]:updatedTeachers}
        })
    }

    const deleteSlotFromTimetable = (slot:any,period:any) => {
      console.log(slot,period)
      setTimeTableData(prev=> {
        return ({
          ...prev,[period.day]:{...prev?.[period.day as Weekday],[period.label]:{}}
        })
      })
      setTeachersAvailability((prev) => {
      const subjectTeachers = prev[slot.class] ?? [];

      const updatedTeachers = subjectTeachers.map((teacher) => {
        if (teacher.teacher_id !== slot.teacher.id) return teacher;
        console.log('pass')
        const currentAvailability = teacher.availability[period.day] ?? [];
        console.log(currentAvailability)
        if (currentAvailability.includes(period.startTime+'-'+period.endTime)) return teacher
        currentAvailability.push(period.startTime+'-'+period.endTime)
        return {
          ...teacher,
          availability: {
            ...teacher.availability,
            [slot.day]: [...currentAvailability],
          },
        };
      });
      return {...prev,[slot.subject]:updatedTeachers}
      })
      
    }

    const addEvent = (data:any) => {

    }

      

    return (
        <TimeTableDesignerContext.Provider value={{teachersAvailability,timeTableData,addSlotToTimetable,deleteSlotFromTimetable,openEventModal,setOpenEventModal}}>
          {children}
      </TimeTableDesignerContext.Provider>
    )
}

export const useTimeTableDesignerContext = () => {
  const context = useContext(TimeTableDesignerContext);
  if (!context) {
    throw new Error("useTimeTableDesignerContext must be used within a TimeTableDesignerProvider");
  }
  return context;
};

