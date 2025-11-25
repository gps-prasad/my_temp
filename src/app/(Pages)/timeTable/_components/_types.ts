type Weekday = 
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

type Break = {
  type: "break";
  label: string;
  startTime: string; // Format: "HH:mm"
  endTime: string;   // Format: "HH:mm"
};

type DaySchedule = {
  name: Weekday
  isHoliday: boolean;
  holidayLabel?: string;
};

type SchoolSchedule = {
  schoolStartTime: string;
  schoolEndTime: string;
  breaks: Break[];
  weekSchedule: DaySchedule[];
};



// 

type UUID = string;

interface Subject {
  id: UUID;
  code: string;
  name: string;
  color: string;
  chapter: string;
}

interface Teacher {
  id: UUID;
  name: string;
  title: string;
  email: string;
}

interface Room {
  id: UUID;
  name: string;
  capacity: number;
}

type DayOfWeek = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

interface SchedulePeriod {
  id: UUID;
  dayOfWeek: DayOfWeek;
  periodNumber: number;
  startTime: string;  // e.g. "08:30"
  endTime: string;    // e.g. "09:10"
  subjectId: UUID;
  teacherId: UUID;
  roomId: UUID;
}

interface ExamDetails {
  subjectId: UUID;
  duration: number;   // in minutes
  totalMarks: number;
  instructions: string;
  venue: string;
}

type AffectedPeriods = "all" | number[];

interface ScheduleOverrideBase {
  id: UUID;
  date: string;
  type: string;
  name: string;
  description: string;
  affectedPeriods: AffectedPeriods;
}

interface HolidayOverride extends ScheduleOverrideBase {
  type: "holiday";
}

interface ExamOverride extends ScheduleOverrideBase {
  type: "exam";
  examDetails: ExamDetails;
}

type ScheduleOverride = HolidayOverride | ExamOverride;

interface ScheduleData {
  weekStartDate: string;
  weekEndDate: string; 
  subjects: Record<UUID, Subject>;
  teachers: Record<UUID, Teacher>;
  rooms: Record<UUID, Room>;
  schedulePeriods: Record<UUID, SchedulePeriod>;
  scheduleOverrides: ScheduleOverride[];
}
