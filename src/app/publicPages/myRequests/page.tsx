'use client'
import React from "react";
import Link from "next/link";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { formatDistanceToNow } from "date-fns";
import styles from './myRequests.module.css';


export type RequestRow = {
  /** Unique id for navigation */
  id: string;
  /** Student name shown as primary link */
  studentName: string;
  /** School name (secondary text) */
  schoolName: string;
  /** Branch name (secondary text) */
  branchName: string;
  /** Current workflow/state */
  state: "Open" | "New" | "Closed";
  /** Last‑updated time */
  updatedAt?: Date | null;
};

const demoRequests: RequestRow[] = [
  {
    id: "1",
    studentName: "Alice Johnson",
    schoolName: "Greenwood High School",
    branchName: "Science",
    state: "Open",
    updatedAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
  },
  {
    id: "2",
    studentName: "Bob Smith",
    schoolName: "Maple Leaf Academy",
    branchName: "Commerce",
    state: "New",
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  },
  {
    id: "3",
    studentName: "Charlie Davis",
    schoolName: "Riverdale Public School",
    branchName: "Arts",
    state: "Closed",
    updatedAt: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
  },
  {
    id: "4",
    studentName: "Diana Green",
    schoolName: "St. Peter's School",
    branchName: "Science",
    state: "Open",
    updatedAt: null, // simulate missing update time
  },
];



const MyRequestsCard: React.FC = () => {
  return (
<div className={styles.container}>
  {/* Card header */}
  <h2 className={styles.header}>My Requests</h2>

  {/* Responsive table */}
  <div className={styles.tableWrapper}>
    <table className={styles.table}>
      <thead>
        <tr className={styles.tableHeadRow}>
          <th className={styles.tableHeader}>Request</th>
          <th className={styles.tableHeader}>State</th>
          <th className={styles.tableHeader}>Updated</th>
        </tr>
      </thead>
      <tbody style={{overflow:'auto'}}>
        {demoRequests?.length > 0 &&
          demoRequests.map((row, idx) => (
            <tr
              key={row.id}
              className={`${styles.tableRow} ${
                idx !== demoRequests.length - 1 ? styles.tableRowBorder : ''
              }`}
            >
              <td className={styles.tableCell}>
                <Link href={`#`} className={styles.link}>
                  {row.studentName}
                </Link>
                <p className={styles.subText}>{row.schoolName}</p>
                <p className={styles.subText}>{row.branchName}</p>
              </td>

              <td className={`${styles.tableCell} ${styles.nowrap}`}>{row.state}</td>

              <td className={`${styles.tableCell} ${styles.nowrap}`}>
                <span className={styles.inlineFlex}>
                  <AccessTimeIcon fontSize="small" className={styles.icon} />
                  {row.updatedAt
                    ? formatDistanceToNow(new Date(row.updatedAt), { addSuffix: true })
                    : 'N/A'}
                </span>
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  </div>
</div>

  );
};

export default MyRequestsCard;