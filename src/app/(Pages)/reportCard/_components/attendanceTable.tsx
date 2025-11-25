import React from "react";
import { AttendanceTableData } from "../_types";

type Props = {
  data: AttendanceTableData;
};

const AttendanceTable: React.FC<Props> = ({ data }) => {
  return (
    <div className="overflow-x-auto mt-6 border border-gray-300">
      <h2 className="text-left font-bold text-red-700 text-sm px-2 py-2">
        ATTENDANCE
      </h2>
      <table className="min-w-full border border-gray-400 text-sm text-center table-fixed">
        <thead>
          <tr className="bg-red-950 text-white">
            <th className="border border-gray-400 text-left px-2 py-1"></th>
            {data.columns.map((col, index) => (
              <th key={index} className="border border-gray-400 px-2 py-1">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, i) => (
            <tr key={i}>
              <td className="border border-gray-400 text-left px-2 py-1 font-medium bg-pink-50">
                {row.label}
              </td>
              {row.values.map((val, j) => (
                <td key={j} className="border border-gray-400 px-2 py-1">
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
