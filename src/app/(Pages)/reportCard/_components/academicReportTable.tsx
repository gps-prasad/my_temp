import React from "react";
import { AcademicReportData } from "../_types";

type Props = {
  data: AcademicReportData;
};

const AcademicReportTable: React.FC<Props> = ({ data }) => {
  return (
    <div className="overflow-x-auto mt-6 border border-gray-300">
      <h2 className="text-center font-bold text-red-700 text-sm mt-2 mb-4">
        {data.title}
      </h2>
      <table className="min-w-full border border-gray-400 text-sm text-center table-fixed">
        <thead>
          <tr className="bg-red-950 text-white">
            <th className="border border-gray-400 px-2 py-1 w-40">SUBJECT</th>
            {data.columns.map((col, i) => (
              <th key={i} className="border border-gray-400 px-2 py-1">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.subjects.map((subject, i) => (
            <tr key={i}>
              <td className="border border-gray-400 px-2 py-1 text-left font-medium bg-pink-50">
                {subject.name}
              </td>
              {subject.grades.map((grade, j) => (
                <td key={j} className="border border-gray-400 px-2 py-1">
                  {grade || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AcademicReportTable;
