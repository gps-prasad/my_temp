export type Period = "Assembly" | "P1" | "P2" | "P3" | "P4" | "Lunch" | "P5" | "P6" | "P7";
export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
export type ShortDay = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";
export type Section = "Section A" | "Section B";
export type ActiveSection = "hw" | "cw" | null;

type Break = {
  type: string;
  label: string;
  startTime: string; // Format: "HH:mm"
  endTime: string;   // Format: "HH:mm"
};

type DaySchedule = {
  name: string;
  isHoliday: boolean;
  holidayLabel?: string; // Optional, only present if isHoliday is true
};

export type TimetableLayout = {
  schoolStartTime: string; // Format: "HH:mm"
  schoolEndTime: string;   // Format: "HH:mm"
  breaks: Break[];
  weekSchedule: DaySchedule[];
};


export interface TimetableEntry {
  id: string;
  day: string;
  period: string;
  subject: string;
  teacher: string;
  date: Date;
  classwork?: string;
  homework?: string;
}

export interface Subjects {
  [subject: string]: {
    teachers: string[];
    availability: {
      [key in ShortDay]: { id: string; time: string }[];
    };
  };
}

export interface ExamMark {
  subject: string;
  score: number;
  total: number;
}

// backend data

type Subject = {
  id: string;
  code: string;
  name: string;
  color: string;
  chapter: string;
};

type Teacher = {
  id: string;
  name: string;
  title: string;
  email: string;
};

type Room = {
  id: string;
  name: string;
  capacity: number;
};

type SchedulePeriod = {
  id: string;
  dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  periodNumber: number;
  startTime: string; 
  endTime: string;   
  subjectId: string;
  teacherId: string;
  roomId: string;
  classwork?:string;
  homework?:string;
  class?: string;
};

type ExamDetails = {
  subjectId: string;
  duration: number; // in minutes
  totalMarks: number;
  instructions: string;
  venue: string;
};


type ScheduleOverride = {
  id: string;
  date: string; 
  type: 'holiday' | 'exam' | 'custom';
  name: string;
  description: string;
  affectedPeriods: 'all' | 'morning' | 'afternoon' | number[];
  examDetails?:ExamDetails;
};

export type ScheduleData = {
  weekStartDate: string;
  weekEndDate: string;
  subjects: Record<string, Subject>;
  teachers: Record<string, Teacher>;
  rooms: Record<string, Room>;
  schedulePeriods: Record<string, SchedulePeriod>;
  scheduleOverrides: ScheduleOverride[];
};
