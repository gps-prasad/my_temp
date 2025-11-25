export type Day =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type ShortDay = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";

export type Period =
  | "P1"
  | "P2"
  | "P3"
  | "P4"
  | "P5"
  | "P6"
  | "P7"
  | "P8"
  | "P9"
  | "Assembly"
  | "Lunch"
  | "Break1"
  | "Break2";

export type Section = "Section A" | "Section B";

export interface TimetableEntry {
  id: string;
  day: Day;
  period: Period;
  subject: string;
  teacher: string;
  date: Date;
}

export interface TimetableConfig {
  className: string;
  startDate: Date | null;
  endDate: Date | null;
  startTime: string;
  lunchBreakAt: string;
  lunchBreakTime: string;
  endTime: string;
  totalPeriods: number;
}

export interface AvailabilitySlot {
  id: string;
  time: string;
}

export interface Subjects {
  [subject: string]: {
    teachers: string[];
    availability: {
      [day in ShortDay]: AvailabilitySlot[];
    };
    lecturerAvailability?: {
      [teacher: string]: {
        [day in ShortDay]: AvailabilitySlot[];
      };
    };
  };
}
