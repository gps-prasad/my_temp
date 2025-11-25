import React from 'react';
import { StudentInfo, SchoolInfo } from "../_types";

type ReportCardHeaderProps = {
  studentInfo: StudentInfo;
  schoolInfo?: Partial<SchoolInfo>;
};

const ReportCardHeader: React.FC<ReportCardHeaderProps> = ({
  studentInfo,
  schoolInfo = {},
}) => {
  const {
    studentName,
    fatherName,
    motherName,
    grade,
    section,
    rollNo,
  } = studentInfo;

  const {
    schoolName = 'Sadhana Infinity',
    subTitle = 'International School',
    motto = '– Leads To Excellence –',
    logoUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGQ4nZ5Rs9gXOoIVcN4QFeJnm_3rsSgsZ1mw&s',
    termTitle = 'TERM-II Examination',
  } = schoolInfo;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="text-center mb-4">
        <img
          src={logoUrl}
          alt="School Logo"
          className="mx-auto w-16 h-16"
        />
        <h1 className="text-2xl font-bold text-gray-800">{schoolName}</h1>
        <p className="text-red-600 text-sm -mt-1">{subTitle}</p>
        <p className="text-xs text-gray-500 italic -mt-1">{motto}</p>
        <h2 className="mt-2 text-base font-semibold underline">{termTitle}</h2>
      </div>

      {/* Student Info */}
      <div className="grid grid-cols-2 gap-y-2 gap-x-8 text-gray-700">
        <div className="flex">
          <span className="font-semibold w-36">Student Name :</span>
          <span>{studentName}</span>
        </div>
        <div className="flex">
          <span className="font-semibold w-36">Father's Name :</span>
          <span>{fatherName}</span>
        </div>
        <div className="flex">
          <span className="font-semibold w-36">Grade/Section :</span>
          <span>{grade}/{section}</span>
        </div>
        <div className="flex">
          <span className="font-semibold w-36">Mother's Name :</span>
          <span>{motherName}</span>
        </div>
        <div className="flex">
          <span className="font-semibold w-36">Roll No :</span>
          <span>{rollNo}</span>
        </div>
      </div>
    </div>
  );
};

export default ReportCardHeader;
