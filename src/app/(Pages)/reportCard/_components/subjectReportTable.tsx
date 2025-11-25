import React from "react";
import { EvaluationData } from "../_types";

const SubjectReportTable = ({data}: {data: EvaluationData}) => {

    const { subject, rows, columns, values } = data;
      

  return (
    <div className="overflow-x-auto max-w-4xl mx-auto mt-6 border border-gray-400">
      <table className="min-w-full table-fixed border-collapse text-sm text-center w-[100%]">
        <thead>
          <tr className="bg-red-950 text-white">
            <th className="border border-gray-400 w-24 px-2 py-1" rowSpan={2}>
              SUBJECT
            </th>
            <th className="border border-gray-400 px-2 py-1" rowSpan={2}>
              COMPETENCIES
            </th>
            {columns.map((col: string, idx: number) => (
              <th key={idx} className="border border-gray-400">
                {col.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((rowLabel: string, rowIndex: number) => (
            <tr key={rowIndex} className="h-10">
              {rowIndex === 0 && (
                <td
                  className="border border-gray-400 text-black bg-slate-300"
                  rowSpan={rows.length}
                >
                  <div className="transform rotate-[-90deg] origin-center">
                    {subject}
                  </div>
                </td>
              )}
              <td className="border border-gray-400 px-2 py-1 text-left">
                {rowLabel}
              </td>
              {columns.map((col: string, colIndex: number) => (
                <td key={colIndex} className="border border-gray-400">
                  {values[rowLabel]?.[col] ? "✓" : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubjectReportTable;
