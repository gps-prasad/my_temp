export type AcademicReportData = {
    title: string;
    columns: string[];
    subjects: {
      name: string;
      grades: string[];
    }[];
  };

export type AttendanceTableData = {
    columns: string[]; // e.g., ["TERM-I", "TERM-II", "Total"]
    rows: {
        label: string;
        values: number[];
    }[];
};

export type EvaluationData = {
    subject: string;
    rows: string[];
    columns: string[];
    values: {
      [competency: string]: {
        [level: string]: boolean;
      };
    };
  };


  export type StudentInfo = {
    studentName: string;
    fatherName: string;
    motherName: string;
    grade: string;
    section: string;
    rollNo: string | number;
  };
  
  export type SchoolInfo = {
    schoolName: string;
    subTitle: string;
    motto: string;
    logoUrl: string;
    termTitle: string;
  };