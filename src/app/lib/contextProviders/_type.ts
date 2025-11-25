type TimeSlot = string;

interface Availability {
  [day: string]: TimeSlot[];
}

interface Teacher {
  teacher_id: string;
  name: string;
  availability: Availability;
}

export interface TeachersAvailability {
  [subject: string]: Teacher[];
}

type Period = {
  time?: string;
  teacher?: Teacher;
  subject?: string;
  class?: string;
  room?: string;
};


export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

type DaySchedule = {
  [period: string]: Period;
};

export type WeekSchedule = {
  [key in Weekday]: DaySchedule;
};


